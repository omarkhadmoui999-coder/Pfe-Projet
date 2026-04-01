from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from jose import jwt
from datetime import datetime, timedelta
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import uuid

app = FastAPI()

SECRET_KEY = "my_super_secret"
ALGORITHM = "HS256"

security = HTTPBearer()

users_db = {}

class UserRegister(BaseModel):
    username: str
    password: str
    role: str

class UserLogin(BaseModel):
    username: str
    password: str

def create_token(data):
    data["exp"] = datetime.utcnow() + timedelta(hours=2)
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

def get_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    return jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])

def require_admin(user):
    if user["role"] != "admin":
        raise HTTPException(403)

@app.post("/register")
def register(user: UserRegister):
    users_db[user.username] = {
        "id": str(uuid.uuid4()),
        "password": user.password,
        "role": user.role,
        "approved": False
    }
    return {"message": "registered"}

@app.post("/approve/{username}")
def approve(username: str):
    users_db[username]["approved"] = True
    return {"message": "approved"}

@app.post("/login")
def login(user: UserLogin):
    db = users_db.get(user.username)

    if not db or db["password"] != user.password:
        raise HTTPException(401)

    if not db["approved"]:
        raise HTTPException(403)

    return {
        "token": create_token({
            "user_id": db["id"],
            "role": db["role"]
        })
    }

@app.get("/users")
def users(user=Depends(get_user)):
    require_admin(user)
    return users_db

@app.delete("/users/{username}")
def delete_user(username: str, user=Depends(get_user)):
    require_admin(user)
    del users_db[username]
    return {"message": "deleted"}

@app.post("/impersonate/{username}")
def impersonate(username: str, user=Depends(get_user)):
    require_admin(user)
    target = users_db[username]
    return {
        "token": create_token({
            "user_id": target["id"],
            "role": target["role"]
        })
    }
