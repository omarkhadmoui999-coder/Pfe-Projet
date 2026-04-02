import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Exam from "./pages/Exam";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Admin from "./pages/Admin";

import AdminUsers from "./pages/AdminUsers";
import AdminDemandes from "./pages/AdminDemandes";
import AdminCourses from "./pages/AdminCourses";
import AdminTeachers from "./pages/AdminTeachers";

import Messages from "./pages/Messages";
import Auth from "./pages/Auth";

import Calendar from "./pages/Calendar";
import Forum from "./pages/Forum";
import Chat from "./pages/Chat";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* AUTH */}
        <Route path="/auth" element={<Auth />} />

        {/* DASHBOARD */}
        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        {/* COURSES */}
        <Route path="/courses" element={
          <ProtectedRoute>
            <Courses />
          </ProtectedRoute>
        } />

        {/* MESSAGES */}
        <Route path="/messages" element={
          <ProtectedRoute>
            <Messages />
          </ProtectedRoute>
        } />

        {/* CALENDAR */}
        <Route path="/calendar" element={
          <ProtectedRoute>
            <Calendar />
          </ProtectedRoute>
        } />

        {/* FORUM */}
        <Route path="/forum" element={
          <ProtectedRoute>
            <Forum />
          </ProtectedRoute>
        } />

        {/* CHAT (Agent IA) */}
        <Route path="/chat" element={
          <ProtectedRoute>
            <Chat />
          </ProtectedRoute>
        } />

        {/* ADMIN PANEL */}
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="admin">
            <Admin />
          </ProtectedRoute>
        } />

        <Route path="/admin/users" element={
          <ProtectedRoute requiredRole="admin">
            <AdminUsers />
          </ProtectedRoute>
        } />

        <Route path="/admin/demandes" element={
          <ProtectedRoute requiredRole="admin">
            <AdminDemandes />
          </ProtectedRoute>
        } />

        <Route path="/admin/courses" element={
          <ProtectedRoute requiredRole="admin">
            <AdminCourses />
          </ProtectedRoute>
        } />

        <Route path="/admin/teachers" element={
          <ProtectedRoute requiredRole="admin">
            <AdminTeachers />
          </ProtectedRoute>
        } />

        {/* 🔥 FIX FOR "INSCRIPTIONS" CARD */}
        <Route path="/admin/inscriptions" element={
          <ProtectedRoute requiredRole="admin">
            <AdminDemandes />
          </ProtectedRoute>
        } />

        {/* FALLBACK (prevents black screen) */}
        <Route path="*" element={<Dashboard />} />

      </Routes>
    </Router>
  );
}

export default App;
