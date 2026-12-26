"use client";

import { useState } from "react";
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export default function ChatBox() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!message.trim() || loading) return;
    setLoading(true);
    setReply("");
    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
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
      <h2 className="text-2xl font-semibold">Ask my AI assistant</h2>
      <div className="mt-3 flex gap-2">
        <input
          className="flex-1 rounded-lg border px-3 py-2"
          value={message}
          maxLength={500}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="What projects have you built?"
        />
        <button className="rounded-lg border px-4" onClick={send} disabled={loading}>
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>
      {reply && <p className="mt-3 whitespace-pre-wrap">{reply}</p>}
    </section>
  );
}