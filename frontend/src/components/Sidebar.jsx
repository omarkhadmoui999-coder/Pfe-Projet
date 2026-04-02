import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  MessageCircle,
  BookOpen,
  FileText,
  Users,
  Shield,
  Calendar,
  Bot,
  Bell,
} from "lucide-react";

import logo from "../assets/logo.png";

export default function Sidebar() {
  const [active, setActive] = useState("Accueil");
  const [expanded, setExpanded] = useState(false);

  const navigate = useNavigate(); // ✅ ADDED

  const user = {
    name: localStorage.getItem("username") || "Utilisateur",
    email: localStorage.getItem("email") || "user@email.com",
  };

  // ✅ ADDED PATHS (matching your App.jsx)
  const menuItems = [
    { name: "Accueil", icon: Home, path: "/" },
    { name: "Messages", icon: MessageCircle, path: "/messages" },
    { name: "Cours", icon: BookOpen, path: "/courses" },
    { name: "Calendrier", icon: Calendar, path: "/calendar" }, // not in App yet
    { name: "Examens", icon: FileText, path: "/exam" }, // not in App yet
    { name: "Notifications", icon: Bell, path: "/notifications" }, // not in App yet
    { name: "Admin Panel", icon: Shield, path: "/admin" },
    { name: "Forum", icon: Users, path: "/forum" }, // not in App yet
    { name: "Agent IA", icon: Bot, path: "/chat" }, // not in App yet
  ];

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className={`h-screen bg-[#061226] text-white flex flex-col justify-between p-3
      transition-all ${expanded ? "duration-300 w-64" : "duration-200 w-20"}`}
    >
      {/* TOP */}
      <div>
        {/* LOGO */}
        <div className="flex flex-col items-center mb-8">
          <img src={logo} alt="logo" className="w-12 h-12 mb-3" />

          <div
            className={`transition-all ${
              expanded
                ? "opacity-100 translate-y-0 duration-300"
                : "opacity-0 -translate-y-2 duration-150"
            }`}
          >
            <h2 className="text-sm font-semibold text-center">{user.name}</h2>
            <p className="text-xs text-gray-400 text-center">{user.email}</p>
          </div>
        </div>

        {/* MENU */}
        <div className="flex flex-col gap-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = active === item.name;

            return (
              <div
                key={index}
                onClick={() => {
                  setActive(item.name);
                  navigate(item.path); // ✅ THIS FIXES EVERYTHING
                }}
                className={`group relative flex items-center py-3 rounded-xl cursor-pointer
                transition-all duration-200
                ${expanded ? "gap-4 px-3" : "justify-center"}
                ${isActive ? "bg-white/10" : "hover:bg-white/5"}`}
              >
                <Icon className="w-5 h-5 text-white" />

                <span
                  className={`text-sm transition-all whitespace-nowrap
                  ${
                    expanded
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-2 absolute"
                  }`}
                >
                  {item.name}
                </span>

                {/* UNDERLINE */}
                <span
                  className={`absolute bottom-1 left-3 h-[2px] bg-green-400 transition-all duration-200
                  ${isActive ? "w-[60%]" : "w-0 group-hover:w-[60%]"}`}
                ></span>

                {/* GLOW */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition duration-200 shadow-[0_0_12px_rgba(0,255,153,0.2)]"></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* LOGOUT */}
      <button className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 transition">
        {expanded ? "Déconnexion" : "⎋"}
      </button>
    </div>
  );
}
