from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import uuid

app = FastAPI()

# 🧠 Fake DB (replace with Cassandra later if needed)
users_db = []

# =========================
# MODELS
# =========================

class RegisterRequest(BaseModel):
    username: str
    password: str
    email: str

class ApproveRequest(BaseModel):
    user_id: str
    role: str  # "teacher" or "student"


# =========================
# REGISTER (NO ROLE)
# =========================

@app.post("/register")
def register(user: RegisterRequest):
    new_user = {
        "id": str(uuid.uuid4()),
        "username": user.username,
        "password": user.password,
        "email": user.email,
        "status": "pending",   # 🔥 IMPORTANT
        "role": None           # no role yet
    }

    users_db.append(new_user)

    return {
        "message": "User registered successfully. Awaiting admin approval.",
        "user_id": new_user["id"]
    }


# =========================
# GET PENDING USERS (ADMIN)
# =========================

@app.get("/admin/pending-users")
def get_pending_users():
    pending = [u for u in users_db if u["status"] == "pending"]
    return pending


# =========================
# APPROVE USER + ASSIGN ROLE
# =========================

@app.post("/admin/approve-user")
def approve_user(data: ApproveRequest):
    for user in users_db:
        if user["id"] == data.user_id:
            user["status"] = "approved"
            user["role"] = data.role

            # 🔥 HERE you would call Keycloak (optional for now)
            # assign_role_to_keycloak(user["id"], data.role)

            return {
                "message": f"User approved as {data.role}",
                "user": user
            }

    raise HTTPException(status_code=404, detail="User not found")


# =========================
# LOGIN (ONLY APPROVED USERS)
# =========================

@app.post("/login")
def login(username: str, password: str):
    for user in users_db:
        if user["username"] == username and user["password"] == password:

            if user["status"] != "approved":
                raise HTTPException(status_code=403, detail="User not approved yet")

            return {
                "message": "Login successful",
                "role": user["role"],
                "user_id": user["id"]
            }

    raise HTTPException(status_code=401, detail="Invalid credentials")
