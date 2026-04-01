import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Admin from "./pages/Admin";

import AdminUsers from "./pages/AdminUsers";
import AdminDemandes from "./pages/AdminDemandes";
import AdminCourses from "./pages/AdminCourses";
import AdminTeachers from "./pages/AdminTeachers";
import Messages from "./pages/Messages";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />

        {/* ADMIN */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/demandes" element={<AdminDemandes />} />
        <Route path="/admin/courses" element={<AdminCourses />} />
        <Route path="/admin/teachers" element={<AdminTeachers />} />

        {/* MESSAGES */}
        <Route path="/messages" element={<Messages />} />
      </Routes>
    </Router>
  );
}

export default App;
