import { useState } from "react";
import PageWrapper from "../components/ui/PageWrapper";
import Input from "../components/ui/Input";

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");

  const addPost = () => {
    if (!text) return;
    setPosts([...posts, text]);
    setText("");
  };

  return (
    <PageWrapper title="Forum" subtitle="Espace de discussion">

      {/* CREATE POST */}
      <div className="flex gap-2 mb-6">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Écrire un post..."
        />

        <button
          onClick={addPost}
          className="bg-blue-600 px-4 rounded-xl"
        >
          Publier
        </button>
      </div>

      {/* POSTS */}
      <div className="space-y-4">
        {posts.map((p, i) => (
          <div
            key={i}
            className="bg-[#111111] p-4 rounded-xl border border-gray-800"
          >
            {p}
          </div>
        ))}
      </div>

    </PageWrapper>
  );
}
