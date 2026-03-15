from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from cassandra.cluster import Cluster
from minio import Minio

app = FastAPI()


cluster = Cluster(["cassandra"])
session = cluster.connect()


minio_client = Minio(
    "minio:9000",
    access_key="minioadmin",
    secret_key="minioadmin",
    secure=False
)

BUCKET_NAME = "courses"


@app.get("/")
def home():
    return {"message": "Download Service Running"}


@app.get("/download/{file_id}")
def download_file(file_id: str):

    query = "SELECT file_name FROM files WHERE id=%s"
    result = session.execute(query, [file_id])
    file = result.one()

    if not file:
        raise HTTPException(status_code=404, detail="File not found")

    try:
        data = minio_client.get_object(BUCKET_NAME, file.file_name)

        return StreamingResponse(
            data,
            media_type="application/octet-stream",
            headers={"Content-Disposition": f"attachment; filename={file.file_name}"}
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))