import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:8000/users", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const list = Object.entries(res.data).map(([u, d]) => ({
      username: u,
      ...d,
    }));

    setUsers(list.filter((u) => u.approved));
  };

  const deleteUser = async (username) => {
    await axios.delete(`http://localhost:8000/users/${username}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-16 p-10 text-white w-full">
        <h1 className="text-3xl mb-6">Users</h1>

        {users.map((u) => (
          <div key={u.username} className="bg-gray-900 p-4 mb-2 flex justify-between">
            <span>{u.username}</span>
            <button onClick={()=>deleteUser(u.username)} className="bg-red-500 px-3">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
