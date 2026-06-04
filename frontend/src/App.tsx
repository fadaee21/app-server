import { useState, useEffect } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:3001";

export default function App() {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [messages, setMessages] = useState<
    { id: number; name: string; content: string }[]
  >([]);

  useEffect(() => {
    fetch(`${API}/messages`)
      .then((r) => r.json())
      .then(setMessages);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`${API}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, content }),
    });
    const saved = await res.json();
    setMessages([saved, ...messages]);
    setName("");
    setContent("");
  };

  return (
    <div
      style={{ maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif" }}
    >
      <h1>Leave a Message</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <br />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Message</label>
          <br />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>
        <button type="submit" style={{ marginTop: 10 }}>
          Send
        </button>
      </form>
      <hr />
      <h2>Messages</h2>
      {messages.map((m) => (
        <div
          key={m.id}
          style={{ borderBottom: "1px solid #ccc", padding: "8px 0" }}
        >
          <strong>{m.name}</strong>: {m.content}
        </div>
      ))}
    </div>
  );
}
