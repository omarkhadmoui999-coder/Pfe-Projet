import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");

  // ---------------- FETCH ----------------
  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:8000/courses");
      console.log("USER COURSES:", res.data);
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // ---------------- FILTER ----------------
  const filtered = courses.filter((c) =>
    c.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-16 p-10 text-white w-full">
        <h1 className="text-3xl mb-6">Courses</h1>

        {/* SEARCH BAR */}
        <input
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-black px-3 py-2 w-full mb-6"
        />

        {/* LIST */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <p className="text-gray-500">No courses found</p>
          ) : (
            filtered.map((c, i) => (
              <div
                key={i}
                className="bg-gray-900 p-4 rounded-xl border border-gray-700 hover:shadow-green-500/40"
              >
                <h2 className="text-lg font-semibold">{c.title}</h2>
                <p className="text-gray-400">{c.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
