from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# KEYCLOAK CONFIG
KEYCLOAK_URL = "http://keycloak:8080"
REALM = "pfe-realm"
CLIENT_ID = "pfe-client"
CLIENT_SECRET = ""  # keep empty

class LoginData(BaseModel):
    username: str
    password: str

@app.post("/login")
def login(data: LoginData):
    url = f"{KEYCLOAK_URL}/realms/{REALM}/protocol/openid-connect/token"

    payload = {
        "client_id": CLIENT_ID,
        "grant_type": "password",
        "username": data.username,
        "password": data.password,
    }

    headers = {
        "Content-Type": "application/x-www-form-urlencoded"
    }

    response = requests.post(url, data=payload, headers=headers)

    # 🔥 DEBUG PRINT
    print("KEYCLOAK RESPONSE:", response.text)

    if response.status_code != 200:
        raise HTTPException(
            status_code=401,
            detail=response.text  # 👈 SHOW REAL ERROR
        )

    return response.json()
