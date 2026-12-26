"use client";

import Link from "next/link";
import { useProfile } from "./Shell";
import { Typing } from "./Effects";

export default function Home() {
  const p = useProfile();
  return (
    <section className="hero grid items-center gap-8 md:grid-cols-2">
      <div>
        <h1 className="font-bold">Hi, I’m <span>{p.name}</span></h1>
        <p className="mt-4 text-lg font-semibold">{p.title}</p>
        <p className="mt-2 min-h-14 text-lg">I build <Typing /></p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="/projects" className="rounded-full bg-teal-500 px-5 py-2 font-semibold text-black">View my projects</Link>
          <a href={p.github} target="_blank" rel="noreferrer" className="rounded-full border border-teal-500 px-5 py-2">GitHub</a>
          <a href="/resume.pdf" download className="rounded-full border border-teal-500 px-5 py-2">Download CV</a>
        </div>
      </div>
      <img src="/profile.png" alt={p.name} className="mx-auto max-h-96" />
    </section>
  );
}