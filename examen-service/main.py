from fastapi import FastAPI

app = FastAPI()
exams = []

@app.post("/exam")
def add(exam: dict):
    exams.append(exam)
    return {"message": "added"}

@app.get("/exam")
def get():
    return exams
