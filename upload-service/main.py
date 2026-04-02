from fastapi import FastAPI, File, UploadFile, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, jwk
import requests
from minio import Minio
from io import BytesIO

app = FastAPI()

# =========================
# 🔐 KEYCLOAK CONFIG
# =========================

security = HTTPBearer()

KEYCLOAK_REALM = "pfe-realm"
KEYCLOAK_BASE_URL = "http://keycloak:8080"  # ✅ INTERNAL DOCKER URL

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
                "verify_aud": False,  # ✅ fix audience issue
                "verify_iss": False   # ✅ fix issuer mismatch (Docker vs localhost)
            }
        )

        return payload

    except Exception as e:
        print("❌ TOKEN ERROR:", e)
        raise HTTPException(status_code=401, detail="Invalid token")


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

# create bucket if not exists
found = minio_client.bucket_exists(BUCKET_NAME)
if not found:
    minio_client.make_bucket(BUCKET_NAME)


# =========================
# 🚀 ROUTES
# =========================

@app.get("/")
def root():
    return {"message": "Upload service running 🚀"}


@app.post("/upload")
async def upload_file(
    file: UploadFile = File(...),
    user=Depends(verify_token)
):
    # ✅ Extract roles from Keycloak token
    roles = user.get("realm_access", {}).get("roles", [])

    # ✅ FIX: allow BOTH teacher AND Admin
    if "teacher" not in roles and "Admin" not in roles:
        raise HTTPException(status_code=403, detail="Only teachers or admins can upload")

    try:
        file_data = await file.read()

        minio_client.put_object(
            BUCKET_NAME,
            file.filename,
            BytesIO(file_data),
            length=len(file_data),
            content_type=file.content_type
        )

        return {
            "message": "File uploaded successfully",
            "filename": file.filename,
            "uploaded_by": user.get("preferred_username"),
            "roles": roles
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
