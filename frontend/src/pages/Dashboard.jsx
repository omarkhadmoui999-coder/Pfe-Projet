import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  MessageCircle,
  Users,
  Shield,
  Calendar,
  FileText,
  Bot,
} from "lucide-react";

import Layout from "../components/Layout"; // ✅ NEW (instead of Sidebar)
import background from "../assets/background.jpg";
import school from "../assets/school.jpg";
import logo from "../assets/logo.png";

export default function Dashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const baseCards = [
    {
      title: "Cours",
      desc: "Accédez et gérez vos ressources pédagogiques",
      icon: <BookOpen size={40} />,
      path: "/courses",
    },
    {
      title: "Forum",
      desc: "Discutez avec les autres",
      icon: <Users size={40} />,
      path: "/forum",
    },
    {
      title: "Messagerie",
      desc: "Communication en temps réel",
      icon: <MessageCircle size={40} />,
      path: "/chat",
    },
    {
      title: "Calendrier",
      desc: "Consultez votre planning",
      icon: <Calendar size={40} />,
      path: "/calendar",
    },
    {
      title: "Examens",
      desc: "Passez vos examens en ligne",
      icon: <FileText size={40} />,
      path: "/exam",
    },
    {
      title: "Agent IA",
      desc: "Assistant intelligent pour vous aider",
      icon: <Bot size={40} />,
      path: "/chat", // ✅ FIXED (was /ai which doesn't exist)
    },
  ];

  const adminCard = {
    title: "Administration",
    desc: "Gérez la plateforme",
    icon: <Shield size={40} />,
    path: "/admin",
  };

  const cards =
    role === "admin" ? [...baseCards, adminCard] : baseCards;

  return (
    <Layout>

      {/* BACKGROUND ONLY (UNCHANGED) */}
      <div
        className="min-h-screen text-white"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        {/* HERO CARD (UNCHANGED) */}
        <div className="relative mb-12 rounded-2xl overflow-hidden border border-gray-700">

          <img
            src={school}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />

          <div className="relative p-8 flex items-center gap-6">

            <img src={logo} className="w-20 h-20 object-contain" />

            <div>
              <h1 className="text-3xl font-bold text-cyan-400 mb-2">
                Ecole Supérieure de Technologie de Salé
              </h1>

              <p className="text-gray-300 max-w-2xl">
                Cette plateforme pédagogique permet aux étudiants et aux enseignants
                d’accéder facilement aux ressources académiques, de communiquer en temps réel,
                de consulter les calendriers et de passer des examens en ligne.
                Elle centralise tous les outils nécessaires pour améliorer l’apprentissage
                et la gestion académique au sein de l’établissement.
              </p>
            </div>

          </div>
        </div>

        {/* CARDS (UNCHANGED STYLE) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => navigate(card.path)}
              className="cursor-pointer p-6 rounded-2xl
              bg-gradient-to-br from-gray-900 to-gray-800
              border border-gray-700
              transition-all duration-300
              hover:scale-105
              hover:shadow-[0_12px_30px_#22d3ee55]"
            >
              <div className="text-blue-400 mb-4">
                {card.icon}
              </div>

              <h2 className="text-xl font-semibold">
                {card.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>

    </Layout>
  );
}
