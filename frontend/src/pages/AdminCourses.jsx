import { useEffect, useState } from "react";
import axios from "axios";
import PageWrapper from "../components/ui/PageWrapper";
import Input from "../components/ui/Input";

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

  // ---------------- UPLOAD ----------------
  const handleUpload = async () => {
    if (!file) {
      alert("Choose a file first");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      // Upload file (MinIO)
      await axios.post("http://localhost:8001/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Save metadata (Cassandra)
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
    <PageWrapper
      title="Gestion des cours"
      subtitle="Upload et gestion des fichiers"
      action={
        <div className="flex items-center gap-3">
          {/* FILE INPUT */}
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="bg-white text-black px-2 py-1 rounded"
          />

          {/* UPLOAD BUTTON */}
          <button
            onClick={handleUpload}
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl"
          >
            Upload
          </button>
        </div>
      }
    >
      {/* LIST */}
      <div className="space-y-4">
        {courses.map((c, i) => (
          <div
            key={i}
            className="bg-[#111111] p-4 rounded-xl border border-gray-800"
          >
            <h2 className="text-lg font-semibold">{c.title}</h2>
            <p className="text-gray-400">{c.description}</p>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
