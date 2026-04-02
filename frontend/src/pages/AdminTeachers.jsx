import { useState } from "react";
import axios from "axios";
import PageWrapper from "../components/ui/PageWrapper";
import StatCard from "../components/ui/StatCard";
import Input from "../components/ui/Input";

export default function AdminTeachers() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      // TODO: connect backend
      // await axios.post("http://localhost:8000/teachers", form);
      console.log("Teacher created:", form);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <PageWrapper
      title="Gestion des enseignants"
      subtitle="Ajoutez et gérez les enseignants"
    >
      {/* STATS */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard title="Enseignants" value="0" color="blue" />
        <StatCard title="Cours assignés" value="0" color="green" />
        <StatCard title="Départements" value="0" color="purple" />
      </div>

      {/* FORM */}
      <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 max-w-3xl">
        <h2 className="mb-4 text-lg font-semibold">Nouvel enseignant</h2>

        <div className="grid grid-cols-2 gap-4">
          <Input name="firstName" placeholder="Prénom" onChange={handleChange} />
          <Input name="lastName" placeholder="Nom" onChange={handleChange} />
          <Input name="email" placeholder="Email" onChange={handleChange} />
          <Input name="department" placeholder="Département" onChange={handleChange} />
          <Input name="username" placeholder="Username" onChange={handleChange} />
          <Input name="password" type="password" placeholder="Mot de passe" onChange={handleChange} />
        </div>

        <button
          onClick={handleSubmit}
          className="mt-4 bg-green-600 px-4 py-2 rounded-xl"
        >
          Ajouter
        </button>
      </div>
    </PageWrapper>
  );
}
