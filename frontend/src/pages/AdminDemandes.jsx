import { useState } from "react";
import PageWrapper from "../components/ui/PageWrapper";
import StatCard from "../components/ui/StatCard";

export default function AdminDemandes() {
  const [demandes, setDemandes] = useState([
    { name: "Student 1", status: "pending" },
    { name: "Student 2", status: "approved" },
    { name: "Student 3", status: "rejected" },
  ]);

  const updateStatus = (index, status) => {
    const updated = [...demandes];
    updated[index].status = status;
    setDemandes(updated);
  };

  return (
    <PageWrapper
      title="Demandes de récupération"
      subtitle="Validez ou refusez les demandes"
    >
      {/* STATS */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard title="En attente" value={demandes.filter(d => d.status==="pending").length} color="yellow" />
        <StatCard title="Approuvées" value={demandes.filter(d => d.status==="approved").length} color="green" />
        <StatCard title="Rejetées" value={demandes.filter(d => d.status==="rejected").length} color="red" />
        <StatCard title="Total" value={demandes.length} color="blue" />
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {demandes.map((d, i) => (
          <div
            key={i}
            className="bg-[#111111] p-4 rounded-xl border border-gray-800 flex justify-between items-center"
          >
            <div>
              <p>{d.name}</p>
              <p className="text-gray-400 text-sm">{d.status}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => updateStatus(i, "approved")}
                className="bg-green-600 px-3 py-1 rounded"
              >
                ✔
              </button>

              <button
                onClick={() => updateStatus(i, "rejected")}
                className="bg-red-600 px-3 py-1 rounded"
              >
                ✖
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
