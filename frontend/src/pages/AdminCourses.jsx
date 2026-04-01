import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [file, setFile] = useState(null);

  const token = localStorage.getItem("token");

  // ---------------- FETCH ----------------
  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:8000/courses");
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // ---------------- UPLOAD FILE ----------------
  const handleUpload = async () => {
    if (!file) {
      alert("Choose a file first");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      // 🔥 upload to MinIO service
      await axios.post("http://localhost:8001/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // 🔥 save metadata in Cassandra
      await axios.post("http://localhost:8000/courses", {
        title: file.name,
        description: "Uploaded file",
        teacher_id: "teacher1",
      });

      setFile(null);
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-16 p-10 text-white w-full">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl">Admin Courses</h1>

          {/* 🔥 REAL FILE INPUT */}
          <div className="flex items-center gap-3">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="text-white"
            />

            <button
              onClick={handleUpload}
              className="bg-green-500 px-4 py-1 hover:bg-green-600"
            >
              Upload
            </button>
          </div>
        </div>

        {/* LIST */}
        <div className="space-y-4">
          {courses.map((c, i) => (
            <div
              key={i}
              className="bg-gray-900 p-4 rounded-xl border border-gray-700"
            >
              <h2>{c.title}</h2>
              <p className="text-gray-400">{c.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
