import PageWrapper from "../components/ui/PageWrapper";
import StatCard from "../components/ui/StatCard";
import Table from "../components/ui/Table";

export default function Users() {
  const columns = ["Nom", "Email", "Username", "Rôle", "Actions"];

  const data = [
    ["Admin User", "admin@mail.com", "@admin", "Admin", "Supprimer"],
    ["mugule", "mugule@mail.com", "@mugule", "Étudiant", "Supprimer"],
  ];

  return (
    <PageWrapper
      title="Gestion des utilisateurs"
      subtitle="Créez et gérez les comptes"
      action={
        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl">
          + Ajouter utilisateur
        </button>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard title="Total" value="5" color="blue" />
        <StatCard title="Étudiants" value="3" color="green" />
        <StatCard title="Profs" value="1" color="yellow" />
        <StatCard title="Admins" value="1" color="purple" />
      </div>

      {/* Table */}
      <Table columns={columns} data={data} />
    </PageWrapper>
  );
}
