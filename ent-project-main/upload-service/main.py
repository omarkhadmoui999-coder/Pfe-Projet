from fastapi import FastAPI, UploadFile, File, Form, Header, HTTPException
from cassandra.cluster import Cluster
from minio import Minio
from jose import jwt, JWTError
import uuid
import io
import time

app = FastAPI()

SECRET_KEY = "mysecretkey"
ALGORITHM = "HS256"

# -------------------
# CONNECT CASSANDRA
# -------------------
def connect():
    while True:
        try:
            cluster = Cluster(["cassandra"])
            session = cluster.connect("ent")
            print("Connected to Cassandra")
            return session
        except:
            print("Waiting Cassandra...")
            time.sleep(5)

session = connect()

# -------------------
# MINIO
# -------------------
minio_client = Minio(
    "minio:9000",
    access_key="minioadmin",
    secret_key="minioadmin",
    secure=False
)

bucket_name = "courses"

if not minio_client.bucket_exists(bucket_name):
    minio_client.make_bucket(bucket_name)

# -------------------
# JWT VERIFY
# -------------------
def verify_token(authorization: str = Header(...)):
    try:
        if not authorization.startswith("Bearer "):
            raise HTTPException(401, "Invalid token format")

        token = authorization.split(" ")[1]
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])

        return payload

    except JWTError:
        raise HTTPException(401, "Invalid or expired token")

# -------------------
# ROUTES
# -------------------
@app.get("/")
def home():
    return {"message": "Upload Service Running"}

@app.post("/upload-course")
async def upload_course(
    title: str = Form(...),
    description: str = Form(...),
    file: UploadFile = File(...),
    user=verify_token  # 🔥 PROTECTION HERE
):
    # 🔐 ROLE CHECK
    if user["role"] != "teacher":
        raise HTTPException(403, "Only teachers can upload")

    course_id = str(uuid.uuid4())

    file_data = await file.read()
    file_name = f"{course_id}_{file.filename}"

    file_stream = io.BytesIO(file_data)

    minio_client.put_object(
        bucket_name,
        file_name,
        data=file_stream,
        length=len(file_data),
        content_type=file.content_type
    )

    file_url = f"http://minio:9000/{bucket_name}/{file_name}"

    session.execute(
        """
        INSERT INTO courses (id, title, description, file_url)
        VALUES (%s, %s, %s, %s)
        """,
        (course_id, title, description, file_url)
    )

    return {
        "id": course_id,
        "title": title,
        "description": description,
        "file_url": file_url
    }
