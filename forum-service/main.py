from fastapi import FastAPI

app = FastAPI()
posts = []

@app.post("/post")
def add(post: str):
    posts.append(post)
    return {"message": "posted"}

@app.get("/posts")
def get():
    return posts
