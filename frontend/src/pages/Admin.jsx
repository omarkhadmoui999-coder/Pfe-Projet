import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import {
  Users,
  BookOpen,
  ClipboardList,
  MessageCircle,
} from "lucide-react";

export default function Admin() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Gestion Utilisateurs",
      desc: "Créer, modifier et supprimer les comptes",
      icon: <Users size={40} />,
      path: "/admin/users",
    },
    {
      title: "Enseignants",
      desc: "Gérer les profils des enseignants",
      icon: <Users size={40} />,
      path: "/admin/teachers",
    },
    {
      title: "Gestion Cours",
      desc: "Ajouter / modifier les cours",
      icon: <BookOpen size={40} />,
      path: "/admin/courses",
    },
    {
      title: "Inscriptions",
      desc: "Suivre les inscriptions",
      icon: <ClipboardList size={40} />,
      path: "/admin/inscriptions",
    },
    {
      title: "Demandes",
      desc: "Valider les demandes",
      icon: <ClipboardList size={40} />,
      path: "/admin/demandes",
    },
    {
      title: "Messagerie",
      desc: "Communication globale",
      icon: <MessageCircle size={40} />,
      path: "/messages",
    },
  ];

  return (
    <div className="flex">
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div className="min-h-screen bg-black text-white p-10 w-full ml-16">
        <h1 className="text-4xl font-bold mb-10 text-blue-400">
          Admin Panel
        </h1>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => navigate(card.path)}
              className="cursor-pointer p-6 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 transition-all duration-300 hover:scale-105 hover:shadow-blue-500/40 hover:shadow-xl"
            >
              {/* ICON */}
              <div className="text-blue-400 mb-4">
                {card.icon}
              </div>

              {/* TITLE */}
              <h2 className="text-xl font-semibold">
                {card.title}
              </h2>

              {/* DESCRIPTION */}
              <p className="text-gray-400 mt-2">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
