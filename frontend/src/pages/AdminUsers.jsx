import { useEffect, useState } from "react";
import axios from "axios";
import PageWrapper from "../components/ui/PageWrapper";
import StatCard from "../components/ui/StatCard";
import Table from "../components/ui/Table";
import Input from "../components/ui/Input";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  // 🔥 FETCH USERS (ready for backend)
  const fetchUsers = async () => {
    try {
      // TODO: replace with real endpoint
      // const res = await axios.get("http://localhost:8000/users");
      // setUsers(res.data);

      // TEMP DATA
      setUsers([
        {
          name: "Admin User",
          email: "admin@um5.ac.ma",
          username: "@admin",
          role: "Admin",
        },
      ]);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const columns = ["Nom", "Email", "Username", "Rôle"];

  const data = users.map((u) => [
    u.name,
    u.email,
    u.username,
    u.role,
  ]);

  return (
    <PageWrapper
      title="Gestion des utilisateurs"
      subtitle="Gérez les comptes"
      action={
        <button className="bg-blue-600 px-4 py-2 rounded-xl">
          + Ajouter
        </button>
      }
    >
      {/* STATS */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard title="Total" value={users.length} color="blue" />
        <StatCard title="Admins" value="1" color="purple" />
        <StatCard title="Étudiants" value="0" color="green" />
        <StatCard title="Profs" value="0" color="yellow" />
      </div>

      {/* SEARCH */}
      <div className="mb-4">
        <Input placeholder="Rechercher..." />
      </div>

      {/* TABLE */}
      <Table columns={columns} data={data} />
    </PageWrapper>
  );
}
