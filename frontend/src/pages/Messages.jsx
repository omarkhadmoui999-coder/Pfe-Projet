import Layout from "../components/Layout";

export default function Messages() {
  return (
    <Layout>

      <div className="flex gap-6 h-[80vh]">

        {/* LEFT PANEL */}
        <div className="w-1/3 bg-[#0f1b2e] rounded-xl border border-gray-800 p-4 flex flex-col">
          
          <input
            placeholder="Rechercher..."
            className="mb-4 p-2 rounded-lg bg-white text-black"
          />

          <div className="space-y-2">
            <div className="bg-blue-900 p-2 rounded-lg cursor-pointer">
              Professeurs
            </div>
            <div className="p-2 rounded-lg cursor-pointer hover:bg-white/5">
              Étudiants
            </div>
          </div>

        </div>

        {/* RIGHT CHAT */}
        <div className="flex-1 bg-[#0f1b2e] rounded-xl border border-gray-800 flex flex-col">

          {/* HEADER */}
          <div className="p-4 border-b border-gray-800">
            Profs
          </div>

          {/* MESSAGES */}
          <div className="flex-1 flex items-center justify-center text-gray-500">
            Aucun message — soyez le premier à écrire !
          </div>

          {/* INPUT */}
          <div className="p-4 border-t border-gray-800 flex gap-2">
            <input
              placeholder="Écrire un message..."
              className="flex-1 p-2 rounded-lg bg-white text-black"
            />
            <button className="bg-blue-600 px-4 rounded-lg">
              Envoyer
            </button>
          </div>

        </div>

      </div>

    </Layout>
  );
}
