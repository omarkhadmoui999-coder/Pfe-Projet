import { useState } from "react";
import PageWrapper from "../components/ui/PageWrapper";

export default function Calendar() {
  const [tab, setTab] = useState("events");

  return (
    <PageWrapper
      title="Calendrier"
      subtitle="Gestion des événements"
      action={
        <button className="bg-blue-600 px-4 py-2 rounded-xl">
          + Ajouter
        </button>
      }
    >
      {/* Tabs */}
      <div className="flex gap-6 mb-6">
        <button
          onClick={() => setTab("events")}
          className={`pb-2 ${
            tab === "events"
              ? "border-b-2 border-blue-500 text-blue-400"
              : "text-gray-400"
          }`}
        >
          Événements
        </button>

        <button
          onClick={() => setTab("schedule")}
          className={`pb-2 ${
            tab === "schedule"
              ? "border-b-2 border-blue-500 text-blue-400"
              : "text-gray-400"
          }`}
        >
          Emploi du temps
        </button>
      </div>

      {/* CONTENT */}
      {tab === "events" ? (
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800">
          <p className="text-gray-400">Aucun événement pour le moment</p>
        </div>
      ) : (
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800">
          <p className="text-gray-400">Créer un emploi du temps</p>
        </div>
      )}
    </PageWrapper>
  );
}
