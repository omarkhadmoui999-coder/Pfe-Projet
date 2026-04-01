// src/components/Sidebar.jsx

import { useNavigate } from "react-router-dom";
import { Home, BookOpen, Shield, MessageCircle, LogOut } from "lucide-react";
import { logout } from "../auth/auth";
import logo from "../assets/logo.png";

export default function Sidebar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("roles");

  const items = [
    { name: "Home", icon: <Home size={22} />, path: "/" },
    { name: "Courses", icon: <BookOpen size={22} />, path: "/courses" },
    { name: "Messages", icon: <MessageCircle size={22} />, path: "/messages" },
  ];

  if (role && role.includes("admin")) {
    items.push({ name: "Admin", icon: <Shield size={22} />, path: "/admin" });
  }

  return (
    <div className="group fixed left-0 top-0 h-full w-16 hover:w-56 bg-gray-900/95 backdrop-blur-lg transition-all duration-300 flex flex-col items-center py-6 z-50">

      {/* LOGO */}
      <img
        src={logo}
        className="w-10 mb-8 group-hover:w-16 transition-all"
      />

      {/* NAV */}
      <div className="flex flex-col w-full gap-2 flex-1">
        {items.map((item, i) => (
          <div
            key={i}
            onClick={() => navigate(item.path)}
            className="flex items-center px-4 py-3 text-white cursor-pointer hover:bg-gray-800"
          >
            {item.icon}
            <span className="ml-4 opacity-0 group-hover:opacity-100 transition-all">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      {/* 🔥 LOGOUT BUTTON */}
      <div
        onClick={logout}
        className="flex items-center px-4 py-3 text-red-400 cursor-pointer hover:bg-red-900 w-full"
      >
        <LogOut size={22} />
        <span className="ml-4 opacity-0 group-hover:opacity-100">
          Logout
        </span>
      </div>

    </div>
  );
}
