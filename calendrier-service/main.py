from fastapi import FastAPI

app = FastAPI()
events = []

@app.post("/event")
def add(event: dict):
    events.append(event)
    return {"message": "added"}

@app.get("/events")
def get():
    return events
