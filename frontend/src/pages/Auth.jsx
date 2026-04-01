import { useState } from "react";
import axios from "axios";

export default function Auth() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    try {
      setError("");

      const res = await axios.post(
        "http://192.168.1.80:8004/login",
        {
          username,
          password,
        }
      );

      localStorage.setItem("token", res.data.access_token);

      window.location.href = "/";
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-900 to-blue-900">
      <div className="bg-gray-800 p-8 rounded-xl w-80 shadow-lg">
        <h2 className="text-white text-xl mb-6 text-center">Login</h2>

        <input
          className="w-full p-2 mb-4 rounded bg-gray-700 text-white"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-2 mb-2 rounded bg-gray-700 text-white"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p className="text-red-500 text-sm mb-3">{error}</p>
        )}

        <button
          onClick={login}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded"
        >
          Login
        </button>

        {/* REGISTER BUTTON */}
        <button
          onClick={() =>
            window.open(
              "http://192.168.1.80:8081/realms/master/account",
              "_blank"
            )
          }
          className="w-full mt-3 bg-green-500 hover:bg-green-600 text-white py-2 rounded"
        >
          Register
        </button>
      </div>
    </div>
  );
}
