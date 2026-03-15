from flask import Flask, request, jsonify, render_template_string
from flask_jwt_extended import create_access_token, JWTManager
import datetime

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = "super-secret"
jwt = JWTManager(app)

users = {
    "admin": "password"
}

login_page = """
<h2>Loginnnn</h2>
<form method="POST">
  <label>Username:</label><br>
  <input type="text" name="username"><br><br>

  <label>Password:</label><br>
  <input type="password" name="password"><br><br>

  <button type="submit">Login</button>
</form>
"""

@app.route("/login", methods=["GET","POST"])
def login():

    if request.method == "GET":
        return render_template_string(login_page)

    username = request.form.get("username")
    password = request.form.get("password")

    if username in users and users[username] == password:
        access_token = create_access_token(
            identity=username,
            expires_delta=datetime.timedelta(hours=1)
        )
        return f"Login successful! Token: {access_token}"

    return "Bad username or password"


@app.route("/")
def home():
    return "Auth Service Running"


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
