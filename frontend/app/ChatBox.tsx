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
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(question = message) {
    if (!question.trim() || loading) return;
    setLoading(true);
    setReply("");
    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setReply(data.reply);
    } catch {
      setReply("Sorry, something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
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
              setMessage(q);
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

      {reply && <p className="mt-3 whitespace-pre-wrap">{reply}</p>}
    </section>
  );
}