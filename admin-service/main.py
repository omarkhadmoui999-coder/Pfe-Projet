from fastapi import FastAPI, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt
import requests

app = FastAPI()

SECRET_KEY = "my_super_secret"
ALGORITHM = "HS256"

security = HTTPBearer()

AUTH_URL = "http://auth-service:8000"

# ------------------------
# AUTH
# ------------------------
def get_admin(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        if payload.get("role") != "admin":
            raise HTTPException(status_code=403, detail="Admins only")
        return payload
    except:
        raise HTTPException(status_code=401, detail="Invalid token")

# ------------------------
# ROUTES
# ------------------------

@app.get("/")
def root():
    return {"message": "Admin Service Running"}

@app.get("/users")
def list_users(admin=Depends(get_admin)):
    return requests.get(f"{AUTH_URL}/users").json()

@app.delete("/users/{username}")
def delete_user(username: str, admin=Depends(get_admin)):
    return requests.delete(f"{AUTH_URL}/users/{username}").json()
