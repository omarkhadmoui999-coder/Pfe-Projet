from fastapi import FastAPI
import requests

app = FastAPI()

@app.post("/chat")
def chat(prompt: str):
    res = requests.post(
        "http://host.docker.internal:11434/api/generate",
        json={
            "model": "llama3",
            "prompt": prompt,
            "stream": False  # 🔥 IMPORTANT
        }
    )

    data = res.json()

    return {
        "response": data.get("response", "")
    }
