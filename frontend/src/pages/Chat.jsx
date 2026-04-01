import { useState, useEffect } from "react";

export default function Chat() {
  const [ws, setWs] = useState(null);
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8003/ws/chat");

    socket.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    setWs(socket);

    return () => socket.close();
  }, []);

  const sendMessage = () => {
    ws.send(msg);
    setMsg("");
  };

  return (
    <div className="p-10 text-white bg-black min-h-screen">
      <h1 className="text-3xl mb-6">Chat</h1>

      <div className="h-64 overflow-y-auto border p-4 mb-4">
        {messages.map((m, i) => (
          <div key={i}>{m}</div>
        ))}
      </div>

      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        className="text-black px-2"
      />
      <button
        onClick={sendMessage}
        className="ml-2 bg-blue-500 px-4 py-2"
      >
        Send
      </button>
    </div>
  );
}
