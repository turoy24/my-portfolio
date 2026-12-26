"use client";

import { useEffect, useState } from "react";
import ChatBox from "./ChatBox";
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

type Profile = {
  name: string;
  title: string;
  about: string;
  skills: string[];
  projects: { name: string; description: string }[];
  education: string;
  github: string;
};

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/api/profile`)
      .then((res) => res.json())
      .then(setProfile);
  }, []);

  if (!profile) return <p className="p-6">Loading...</p>;
  return (
        <main className="mx-auto min-h-screen max-w-3xl space-y-12 px-6 py-16">
      <section>
        <h1 className="text-4xl font-bold">{profile.name}</h1>
        <p className="mt-2">{profile.title}</p>
        <p className="mt-1 opacity-70">{profile.education}</p>
        <a className="mt-4 inline-block rounded-lg border px-4 py-2" href={profile.github} target="_blank" rel="noreferrer">
          View my GitHub
        </a>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">About</h2>
        <p className="mt-3">{profile.about}</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Skills</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
            <li key={skill} className="rounded-full border px-3 py-1">{skill}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Projects</h2>
        {profile.projects.map((project) => (
          <div key={project.name} className="mt-3 rounded-xl border p-4">
            <h3 className="font-bold">{project.name}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </section>
      <ChatBox />
    </main>
  );
}