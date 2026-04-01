import { useNavigate } from "react-router-dom";
import { Home, BookOpen, Shield, MessageCircle } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const items = [
    { name: "Home", icon: <Home />, path: "/" },
    { name: "Courses", icon: <BookOpen />, path: "/courses" },
    { name: "Messages", icon: <MessageCircle />, path: "/messages" },
  ];

  if (role === "admin") {
    items.push({ name: "Admin", icon: <Shield />, path: "/admin" });
  }

  return (
    <div className="group fixed left-0 top-0 h-full w-16 hover:w-56 bg-gray-900 transition-all flex flex-col py-6 z-50">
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
  );
}
