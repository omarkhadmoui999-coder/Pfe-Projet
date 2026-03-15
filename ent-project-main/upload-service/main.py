import io
from fastapi import FastAPI, UploadFile, File, Form
import os
from cassandra.cluster import Cluster
from minio import Minio
import uuid

app = FastAPI()

# Environment variables (from docker-compose)
CASSANDRA_HOST = os.getenv("CASSANDRA_HOST", "localhost")
MINIO_ENDPOINT = os.getenv("MINIO_ENDPOINT", "localhost:9000")
MINIO_ACCESS_KEY = os.getenv("MINIO_ACCESS_KEY", "admin")
MINIO_SECRET_KEY = os.getenv("MINIO_SECRET_KEY", "password")

# Connect to Cassandra
cluster = Cluster([CASSANDRA_HOST])
session = cluster.connect()

session.execute("""
CREATE KEYSPACE IF NOT EXISTS ent
WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1}
""")

session.set_keyspace("ent")

session.execute("""
CREATE TABLE IF NOT EXISTS courses (
    id UUID PRIMARY KEY,
    title TEXT,
    description TEXT,
    file_url TEXT
)
""")

# Connect to MinIO
minio_client = Minio(
    MINIO_ENDPOINT,
    access_key=MINIO_ACCESS_KEY,
    secret_key=MINIO_SECRET_KEY,
    secure=False
)

bucket_name = "courses"

if not minio_client.bucket_exists(bucket_name):
    minio_client.make_bucket(bucket_name)


@app.get("/")
def read_root():
    return {"message": "Upload Service is running"}


@app.post("/upload-course")
async def upload_course(
    title: str = Form(...),
    description: str = Form(...),
    file: UploadFile = File(...)
):
    course_id = uuid.uuid4()

    # Save file to MinIO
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

    file_url = f"http://{MINIO_ENDPOINT}/{bucket_name}/{file_name}"

    # Save metadata to Cassandra
    session.execute(
        """
        INSERT INTO courses (id, title, description, file_url)
        VALUES (%s, %s, %s, %s)
        """,
        (course_id, title, description, file_url)
    )

    return {
        "id": str(course_id),
        "title": title,
        "description": description,
        "file_url": file_url
    }
