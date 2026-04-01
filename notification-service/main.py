from fastapi import FastAPI

app = FastAPI()

@app.post("/notify")
def notify(msg: str):
    print(msg)
    return {"status": "sent"}
