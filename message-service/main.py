from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from jose import jwt, jwk
import requests

app = FastAPI()

clients = []

# =========================
# 🔐 KEYCLOAK CONFIG
# =========================

KEYCLOAK_REALM = "pfe-realm"
KEYCLOAK_BASE_URL = "http://keycloak:8080"

ISSUER = f"{KEYCLOAK_BASE_URL}/realms/{KEYCLOAK_REALM}"
JWKS_URL = f"{ISSUER}/protocol/openid-connect/certs"


def get_public_key(token: str):
    jwks = requests.get(JWKS_URL).json()
    header = jwt.get_unverified_header(token)

    for key in jwks["keys"]:
        if key["kid"] == header["kid"]:
            return jwk.construct(key)

    raise Exception("Public key not found")


def verify_token(token: str):
    public_key = get_public_key(token)

    payload = jwt.decode(
        token,
        public_key,
        algorithms=["RS256"],
        options={
            "verify_aud": False,
            "verify_iss": False
        }
    )

    return payload


# =========================
# 💬 WEBSOCKET CHAT
# =========================

@app.websocket("/ws")
async def websocket_endpoint(ws: WebSocket):

    # 🔥 FIX: get token from query (browser-compatible)
    token = ws.query_params.get("token")

    if not token:
        await ws.close()
        return

    try:
        payload = verify_token(token)
        roles = payload.get("realm_access", {}).get("roles", [])

        # ✅ Allow ONLY students & teachers
        if "student" not in roles and "teacher" not in roles:
            await ws.close()
            return

    except Exception as e:
        print("❌ WS TOKEN ERROR:", e)
        await ws.close()
        return

    # ✅ Accept connection
    await ws.accept()
    clients.append(ws)

    try:
        while True:
            msg = await ws.receive_text()

            # broadcast to all clients
            for c in clients:
                await c.send_text(msg)

    except WebSocketDisconnect:
        clients.remove(ws)
