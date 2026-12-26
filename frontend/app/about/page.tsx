"use client";

import { useProfile } from "../Shell";
import { Reveal } from "../Effects";

const card = "rounded-2xl border border-teal-800 bg-teal-950/40 p-6";

export default function About() {
  const p = useProfile();
  return (
    <section>
      <h2 className="text-3xl font-semibold text-teal-400">About me</h2>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className={`${card} md:col-span-2`}>
          <p className="text-lg leading-relaxed">{p.about}</p>
          <p className="mt-6 text-2xl italic text-teal-300">Code. Learn. Grow.</p>
        </div>
        <img src="/profile.png" alt={p.name} className="mx-auto max-h-64 rounded-2xl" />
      </div>

      <Reveal>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className={card}>
            <h3 className="font-bold text-teal-400">🎓 Education</h3>
            <p className="mt-3">{p.education}</p>
          </div>
          <div className={card}>
            <h3 className="font-bold text-teal-400">💡 Interests</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.interests.map((item) => (
                <span key={item} className="rounded-full border border-teal-700 px-3 py-1 text-sm">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}