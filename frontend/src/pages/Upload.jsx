import { useState } from "react";
import axios from "axios";
import PageWrapper from "../components/ui/PageWrapper";

export default function Upload() {
  const [file, setFile] = useState(null);

  const token = localStorage.getItem("token");

  const handleUpload = async () => {
    if (!file) {
      alert("Choisissez un fichier");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      await axios.post("http://localhost:8001/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Upload réussi !");
      setFile(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <PageWrapper
      title="Upload"
      subtitle="Ajoutez vos fichiers"
    >
      <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 max-w-xl">
        
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="bg-white text-black px-3 py-2 rounded mb-4"
        />

        <button
          onClick={handleUpload}
          className="bg-green-600 px-4 py-2 rounded-xl"
        >
          Upload
        </button>

      </div>
    </PageWrapper>
  );
}
