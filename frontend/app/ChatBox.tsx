"use client";

import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

const suggestions = [
  "Tell me about Troy",
  "What projects have you built?",
  "What skills do you have?",
];

export default function ChatBox() {
  const [message, setMessage] = useState("");
    const [chat, setChat] = useState<{ role: "user" | "model"; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

    async function send(question = message) {
    if (!question.trim() || loading) return;
    const history = chat.slice(-6).map((t) => ({ ...t, text: t.text.slice(0, 2000) }));
    setLoading(true);
    setMessage("");
    setChat((c) => [...c, { role: "user", text: question }]);
    let text = "Sorry, something went wrong. Please try again.";
    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, history }),
      });
      if (res.status === 429) text = "Too many questions. Please wait a minute.";
      else if (res.ok) text = (await res.json()).reply;
    } catch {}
    setChat((c) => [...c, { role: "model", text }]);
    setLoading(false);
  }

  return (
    <section>
      <h2 className="text-xl font-semibold text-teal-400">Troy AI</h2>
      <p className="mt-2 text-sm opacity-80">
        Hi! Ask me about Troy’s skills and projects.
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((q) => (
          <button
            key={q}
            className="rounded-full border border-teal-700 px-3 py-1 text-sm"
            onClick={() => {
              send(q);
            }}
            disabled={loading}
          >
            {q}
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <input
          className="min-w-0 flex-1 rounded-lg border border-teal-700 px-3 py-2"
          value={message}
          maxLength={500}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Type your question..."
        />
        <button
          className="rounded-lg bg-teal-500 px-4 font-semibold text-black"
          onClick={() => send()}
          disabled={loading}
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>

      <div className="mt-3 flex flex-col gap-2">
        {chat.map((t, i) => (
          <p key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${t.role === "user" ? "self-end bg-teal-500 text-black" : "self-start bg-teal-900/50"}`}>
            {t.text}
          </p>
        ))}
        {loading && <p className="text-sm opacity-70">Troy AI is typing...</p>}
      </div>
    </section>
  );
}