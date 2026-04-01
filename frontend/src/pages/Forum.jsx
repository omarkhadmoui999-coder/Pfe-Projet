import { useState } from "react";

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");

  const addPost = () => {
    setPosts([...posts, text]);
    setText("");
  };

  return (
    <div className="p-10 text-white bg-black min-h-screen">
      <h1 className="text-3xl mb-4">Forum</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="text-black px-2"
      />
      <button onClick={addPost} className="ml-2 bg-blue-500 px-4 py-2">
        Post
      </button>

      <div className="mt-6">
        {posts.map((p, i) => (
          <div key={i} className="border p-2 mb-2">
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}
