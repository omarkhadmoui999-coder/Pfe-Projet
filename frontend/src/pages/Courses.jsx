import Layout from "../components/Layout";
import { Download } from "lucide-react";

export default function Courses() {
  const courses = [
    { title: "Math", description: "Cours de math" },
    { title: "Physique", description: "Cours de physique" },
  ];

  return (
    <Layout>
      <h1 className="text-3xl mb-2">Cours</h1>
      <p className="text-gray-400 mb-6">Consultez vos cours</p>

      <input
        placeholder="Rechercher un cours..."
        className="w-full mb-6 p-3 rounded-lg bg-white text-black"
      />

      <div className="flex flex-col gap-4">
        {courses.map((course, i) => (
          <div
            key={i}
            className="relative group flex justify-between items-center p-5 rounded-xl
            bg-[#0f1b2e] border border-gray-800
            transition-all hover:bg-[#13233d]"
          >
            <div>
              <h2 className="text-lg font-semibold text-lime-400">
                {course.title}
              </h2>
              <p className="text-gray-400 text-sm">
                {course.description}
              </p>
            </div>

            <button
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600
              px-4 py-2 rounded-lg transition"
            >
              <Download size={16} />
              Télécharger
            </button>

            {/* GREEN GLOW */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition shadow-[0_0_15px_rgba(0,255,100,0.25)]"></div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
