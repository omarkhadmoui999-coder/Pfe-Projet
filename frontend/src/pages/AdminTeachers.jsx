import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

export default function AdminTeachers() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:8000/users", {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => {
      const list = Object.entries(res.data).map(([u, d]) => ({
        username: u,
        ...d,
      }));
      setUsers(list.filter(u => u.role === "teacher"));
    });
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-16 p-10 text-white w-full">
        <h1 className="text-3xl">Teachers</h1>

        {users.map(u => (
          <div key={u.username} className="bg-gray-900 p-4 mt-2">
            {u.username}
          </div>
        ))}
      </div>
    </div>
  );
}
