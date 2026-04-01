import { useState } from "react";
import { MessageCircle, Calendar, FileText, Bot, Users, BookOpen } from "lucide-react";

export default function Home({ setPage }) {
  const [search, setSearch] = useState("");

  const services = [
    { name: "Cours", desc: "Ressources pédagogiques", icon: BookOpen, page: "courses" },
    { name: "Messagerie", desc: "Chat temps réel", icon: MessageCircle, page: "chat" },
    { name: "Calendrier", desc: "Planning", icon: Calendar, page: "calendar" },
    { name: "Examens", desc: "Tests en ligne", icon: FileText, page: "exam" },
    { name: "Forum", desc: "Discussions", icon: Users, page: "forum" },
    { name: "IA", desc: "Assistant intelligent", icon: Bot, page: "ai" },
  ];

  return (
    <div className="space-y-10">

      <h1 className="text-3xl font-bold text-blue-400">Dashboard</h1>

      {/* SEARCH */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            localStorage.setItem("search", search);
            setPage("courses");
          }
        }}
        placeholder="Rechercher des cours..."
        className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800"
      />

      {/* GRID */}
      <div className="grid grid-cols-3 gap-6">

        {services.map((s, i) => {
          const Icon = s.icon;

          return (
            <div
              key={i}
              onClick={() => setPage(s.page)}
              className="cursor-pointer bg-zinc-900 border border-zinc-800 rounded-2xl 
              flex flex-col items-center justify-center gap-4 p-8 h-48
              hover:border-blue-500 hover:shadow-[0_0_30px_#3b82f6] hover:scale-105"
            >
              <Icon size={40} className="text-blue-400" />

              <div className="text-center">
                <h2 className="text-lg font-semibold">{s.name}</h2>
                <p className="text-sm text-gray-400">{s.desc}</p>
              </div>
            </div>
          );
        })}

      </div>

    </div>
  );
}
