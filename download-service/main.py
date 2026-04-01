from fastapi import FastAPI, HTTPException, Header
from fastapi.responses import StreamingResponse
from cassandra.cluster import Cluster
from minio import Minio
from jose import jwt, JWTError
import time

app = FastAPI()

SECRET_KEY = "my_super_secret"
ALGORITHM = "HS256"

# -------------------
# CONNECT TO CASSANDRA
# -------------------
def connect_to_cassandra():
    while True:
        try:
            cluster = Cluster(["cassandra"])
            session = cluster.connect()
            print("Connected to Cassandra")
            return session
        except:
            print("Cassandra not ready...")
            time.sleep(5)

session = connect_to_cassandra()

# -------------------
# MINIO
# -------------------
minio_client = Minio(
    "minio:9000",
    access_key="minioadmin",
    secret_key="minioadmin",
    secure=False
)

BUCKET_NAME = "uploads"

# -------------------
# JWT VERIFY
# -------------------
def verify_token(authorization: str = Header(...)):
    try:
        if not authorization.startswith("Bearer "):
            raise HTTPException(401, "Invalid token format")

        token = authorization.split(" ")[1]
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])

        return payload  # contains user_id + role

    except JWTError:
        raise HTTPException(401, "Invalid or expired token")

# -------------------
# ROUTES
# -------------------
@app.get("/")
def home():
    return {"message": "Download Service Running"}

@app.get("/download/{file_id}")
def download_file(file_id: str, user=verify_token):
    # user = decoded token

    query = "SELECT file_name FROM files WHERE id=%s"
    result = session.execute(query, [file_id])
    file = result.one()

    if not file:
        raise HTTPException(404, "File not found")

    try:
        data = minio_client.get_object(BUCKET_NAME, file.file_name)

        return StreamingResponse(
            data,
            media_type="application/octet-stream",
            headers={
                "Content-Disposition": f"attachment; filename={file.file_name}"
            }
        )

    except Exception as e:
        raise HTTPException(500, str(e))
