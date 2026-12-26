"use client";

import { useEffect, useState } from "react";

const API = `${process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000"}/api/feedback`;
const box = "rounded-xl border border-teal-800 bg-teal-950/40 p-3";

export default function Feedback() {
  const [items, setItems] = useState<{ id: number; name: string; message: string }[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch(API)
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .catch(() => {});
  }, []);

  async function submit() {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), message: message.trim() }),
    }).catch(() => null);
    if (res?.ok) {
      setName("");
      setMessage("");
      setStatus("Thanks! It will appear after approval.");
    } else {
      setStatus("Couldn’t send. Enter your name and a short message, or try later.");
    }
  }

  return (
    <section id="feedback">
      <h2 className="text-2xl font-semibold text-teal-400">Feedback</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {items.map((f) => (
          <div key={f.id} className={box}>
            <p>“{f.message}”</p>
            <p className="mt-2 text-sm text-teal-300">{f.name}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-3">
        <input className={box} placeholder="Your name" maxLength={50} value={name} onChange={(e) => setName(e.target.value)} />
        <textarea className={box} placeholder="Your feedback" maxLength={300} value={message} onChange={(e) => setMessage(e.target.value)} />
        <button className="self-start rounded-full bg-teal-500 px-5 py-2 font-semibold text-black" onClick={submit}>
          Send feedback
        </button>
        <p className="text-sm">{status}</p>
      </div>
    </section>
  );
}