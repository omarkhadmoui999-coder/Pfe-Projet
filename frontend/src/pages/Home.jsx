import { useState } from "react";
import {
  MessageCircle,
  Calendar,
  FileText,
  Bot,
  Users,
  BookOpen,
  Bell,
} from "lucide-react";

export default function Home({ setPage }) {
  const [search, setSearch] = useState("");

  const services = [
    {
      name: "Cours",
      desc: "Accédez et gérez vos ressources pédagogiques",
      icon: BookOpen,
      page: "courses",
    },
    {
      name: "Messagerie",
      desc: "Communiquez en temps réel",
      icon: MessageCircle,
      page: "chat",
    },
    {
      name: "Calendrier",
      desc: "Consultez votre planning",
      icon: Calendar,
      page: "calendar",
    },
    {
      name: "Examens",
      desc: "Passez vos tests en ligne",
      icon: FileText,
      page: "exam",
    },
    {
      name: "Forum",
      desc: "Participez aux discussions",
      icon: Users,
      page: "forum",
    },
    {
      name: "Notifications",
      desc: "Consultez les dernières alertes",
      icon: Bell,
      page: "notifications",
    },
    {
      name: "Agent IA",
      desc: "Assistant intelligent pour vous aider",
      icon: Bot,
      page: "ai",
    },
  ];

  return (
    <div className="space-y-10">

      <h1 className="text-3xl font-bold text-blue-400">Tableau de bord</h1>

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
        className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none focus:border-blue-500"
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
              flex flex-col items-center justify-center gap-3 p-6 h-48
              transition-all duration-300
              hover:border-blue-500 hover:shadow-[0_0_30px_#3b82f6] hover:scale-105"
            >
              <Icon size={36} className="text-blue-400" />

              <div className="text-center">
                <h2 className="text-lg font-semibold">{s.name}</h2>
                <p className="text-xs text-gray-400 mt-1">{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
