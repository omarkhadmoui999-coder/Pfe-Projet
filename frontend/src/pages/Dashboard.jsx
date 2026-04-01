import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  MessageSquare,
  Shield,
  Calendar,
  FileText,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role"); // "admin" | "teacher" | "student"

  const baseCards = [
    {
      title: "Courses",
      desc: "Browse and manage courses",
      icon: <BookOpen size={40} />,
      path: "/courses",
    },
    {
      title: "Forum",
      desc: "Discuss with others",
      icon: <MessageSquare size={40} />,
      path: "/forum",
    },
    {
      title: "Chat",
      desc: "Real-time messaging",
      icon: <MessageSquare size={40} />,
      path: "/chat",
    },
    {
      title: "Calendar",
      desc: "View schedule",
      icon: <Calendar size={40} />,
      path: "/calendar",
    },
    {
      title: "Exam",
      desc: "Take exams",
      icon: <FileText size={40} />,
      path: "/exam",
    },
  ];

  const adminCard = {
    title: "Admin",
    desc: "Manage platform",
    icon: <Shield size={40} />,
    path: "/admin",
  };

  const cards =
    role === "admin" ? [...baseCards, adminCard] : baseCards;

  return (
    <div className="flex">
      <Sidebar />

      <div className="min-h-screen bg-black text-white p-10 w-full ml-16">
        <h1 className="text-4xl font-bold mb-10 text-blue-400">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => navigate(card.path)}
              className="cursor-pointer p-6 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 transition-all duration-300 hover:scale-105 hover:shadow-blue-500/40 hover:shadow-xl"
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
    </div>
  );
}
