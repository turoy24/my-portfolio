"use client";

import { useState } from "react";
import { motion } from "motion/react";

const categories: Record<string, string[]> = {
  All: [],
  Frontend: ["Next.js", "TypeScript", "Tailwind CSS"],
  Backend: ["Python", "FastAPI"],
};

type Props = {
  skills: string[];
  projects: { name: string; technologies?: string[] }[];
};

const icons: Record<string, string> = {
  Python: "python",
  FastAPI: "fastapi",
  "Next.js": "nextjs",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
};

export default function Skills({ skills, projects }: Props) {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState("");

  const shown = skills.filter((s) => category === "All" || categories[category].includes(s));
  const usedIn = projects.filter((p) => p.technologies?.includes(selected)).map((p) => p.name);

  return (
    <section id="skills" className="scroll-mt-28">
      <h2 className="text-2xl font-semibold text-teal-400">Skills</h2>

      <div className="mt-3 flex flex-wrap gap-2">
        {Object.keys(categories).map((c) => (
          <button key={c} onClick={() => { setCategory(c); setSelected(""); }}
            className={`rounded-full border border-teal-700 px-4 py-1 text-sm ${category === c ? "bg-teal-500 text-black" : ""}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {shown.map((skill) => (
          <motion.button layout key={skill} onClick={() => setSelected(skill)}
            whileHover={{ scale: 1.08, y: -4 }} whileTap={{ scale: 0.95 }}
            className={`rounded-xl border px-6 py-4 ${selected === skill ? "border-teal-300 bg-teal-900/50" : "border-teal-900"}`}>
            {icons[skill] && (
              <img
                src={`https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${icons[skill]}/${icons[skill]}-original.svg`}
                alt=""
                className="mx-auto mb-2 h-9 w-9 rounded-lg bg-white p-1"
              />
            )}
            <span className="text-sm">{skill}</span>
          </motion.button>
        ))}
      </div>

      {selected && (
        <p className="mt-4 text-sm">
          {usedIn.length ? `${selected} is used in: ${usedIn.join(", ")}` : `No project listed for ${selected} yet.`}
        </p>
      )}
    </section>
  );
}