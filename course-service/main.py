from fastapi import FastAPI, Query
from cassandra.cluster import Cluster
import uuid, time

app = FastAPI()

def connect():
    while True:
        try:
            cluster = Cluster(["cassandra"])
            session = cluster.connect()

            session.execute("""
            CREATE KEYSPACE IF NOT EXISTS courses
            WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1}
            """)

            session.set_keyspace("courses")

            session.execute("""
            CREATE TABLE IF NOT EXISTS courses (
                id UUID PRIMARY KEY,
                title TEXT,
                description TEXT,
                teacher_id TEXT
            )
            """)

            return session
        except:
            time.sleep(5)

session = connect()

@app.post("/courses")
def create(title: str, description: str, teacher_id: str):
    cid = uuid.uuid4()
    session.execute(
        "INSERT INTO courses (id,title,description,teacher_id) VALUES (%s,%s,%s,%s)",
        (cid, title, description, teacher_id)
    )
    return {"id": str(cid)}

@app.get("/courses")
def all():
    rows = session.execute("SELECT * FROM courses")
    return [dict(r._asdict()) for r in rows]

@app.get("/courses/search")
def search(title: str = None):
    rows = session.execute("SELECT * FROM courses")
    return [dict(r._asdict()) for r in rows if title.lower() in r.title.lower()]
