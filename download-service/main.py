from fastapi import FastAPI, HTTPException, Depends
from fastapi.responses import StreamingResponse
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from cassandra.cluster import Cluster
from minio import Minio
from jose import jwt, jwk
import requests
import time

app = FastAPI()

# =========================
# 🔐 KEYCLOAK CONFIG (FIXED)
# =========================

security = HTTPBearer()

KEYCLOAK_REALM = "pfe-realm"
KEYCLOAK_BASE_URL = "http://keycloak:8080"

ISSUER = f"{KEYCLOAK_BASE_URL}/realms/{KEYCLOAK_REALM}"
JWKS_URL = f"{ISSUER}/protocol/openid-connect/certs"


def get_public_key(token: str):
    jwks = requests.get(JWKS_URL).json()
    header = jwt.get_unverified_header(token)

    for key in jwks["keys"]:
        if key["kid"] == header["kid"]:
            return jwk.construct(key)

    raise Exception("Public key not found")


def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials

    try:
        public_key = get_public_key(token)

        payload = jwt.decode(
            token,
            public_key,
            algorithms=["RS256"],
            options={
                "verify_aud": False,
                "verify_iss": False
            }
        )

        return payload

    except Exception as e:
        print("❌ TOKEN ERROR:", e)
        raise HTTPException(status_code=401, detail="Invalid token")


# =========================
# 🗄️ CONNECT TO CASSANDRA
# =========================

def connect_to_cassandra():
    while True:
        try:
            cluster = Cluster(["cassandra"])
            session = cluster.connect()
            print("✅ Connected to Cassandra")
            return session
        except:
            print("⏳ Cassandra not ready... retrying")
            time.sleep(5)

session = connect_to_cassandra()

# =========================
# 🪣 MINIO CONFIG
# =========================

minio_client = Minio(
    "minio:9000",
    access_key="minioadmin",
    secret_key="minioadmin",
    secure=False
)

BUCKET_NAME = "uploads"

# =========================
# 🚀 ROUTES
# =========================

@app.get("/")
def home():
    return {"message": "Download Service Running 🚀"}


@app.get("/download/{file_id}")
def download_file(file_id: str, user=Depends(verify_token)):
    file_name = None

    # Try Cassandra
    try:
        query = "SELECT file_name FROM files WHERE id=%s"
        result = session.execute(query, [file_id])
        file = result.one()

        if file:
            file_name = file.file_name

    except Exception as e:
        print("⚠️ Cassandra error:", e)

    # Fallback
    if not file_name:
        print("⚠️ Using file_id as filename directly")
        file_name = file_id

    try:
        data = minio_client.get_object(BUCKET_NAME, file_name)

        return StreamingResponse(
            data,
            media_type="application/octet-stream",
            headers={
                "Content-Disposition": f"attachment; filename={file_name}"
            }
        )

    except Exception as e:
        print("❌ DOWNLOAD ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))
