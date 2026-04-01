import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Messages() {
  const users = ["omar", "teacher1"];
  const [selected, setSelected] = useState(null);

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-16 flex w-full text-white">
        {/* LEFT */}
        <div className="w-1/3 bg-gray-900 p-4">
          {users.map(u => (
            <div key={u} onClick={()=>setSelected(u)} className="p-3 hover:bg-gray-800 cursor-pointer">
              {u}
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div className="flex-1 p-4">
          {selected ? `Chat with ${selected}` : "Select a user"}
        </div>
      </div>
    </div>
  );
}
