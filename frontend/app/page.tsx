"use client";

import { useEffect, useState } from "react";
import ChatBox from "./ChatBox";
import Skills from "./Skills";
import ProjectDetails from "./ProjectDetails";
import { Typing, Reveal } from "./Effects";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

type Profile = {
  name: string;
  title: string;
  about: string;
  education: string;
  github: string;
  email: string;
  skills: string[];
    projects: {
    name: string;
    description: string;
    image?: string;
    technologies?: string[];
    role?: string;
    features?: string[];
  }[];
};

const heading = "text-2xl font-semibold text-teal-400";
const card = "rounded-2xl border border-teal-900 p-5 transition hover:-translate-y-1 hover:border-teal-400";
const outline = "whitespace-nowrap rounded-full border border-teal-500 px-5 py-2";

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/api/profile`)
      .then((res) => res.json())
      .then(setProfile);
  }, []);

  if (!profile) return <p className="p-6">Loading...</p>;

  return (
    <>
      <nav className="sticky top-0 z-10 border-b border-teal-900 bg-[#04110f]/90">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-6 py-4">
          <span className="font-bold text-teal-400">{profile.name}</span>
          <div className="flex gap-5 text-sm">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl space-y-12 px-6 pt-12 pb-28">
        <section className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h1 className="text-5xl font-bold">
              Hi, I’m <span className="text-teal-400">{profile.name}</span>
            </h1>
            <p className="mt-4 text-lg font-semibold">{profile.title}</p>
            <p className="mt-2 min-h-14 text-lg">I build <Typing /></p>
            <p className="opacity-70">{profile.education}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a href="#projects" className="whitespace-nowrap rounded-full bg-teal-500 px-5 py-2 font-semibold text-black">View my projects</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className={outline}>GitHub</a>
              <a href="/resume.pdf" download className={outline}>Download CV</a>
            </div>
          </div>
          <img src="/profile.png" alt={profile.name} className="mx-auto max-h-96 drop-shadow-[0_0_40px_#14b8a6]" />
        </section>

        <Reveal>
          <section id="about" className={`scroll-mt-28 ${card}`}>
            <h2 className={heading}>About me</h2>
            <p className="mt-3">{profile.about}</p>
          </section>
        </Reveal>

        <Reveal>
          <Skills skills={profile.skills} projects={profile.projects} />
        </Reveal>

        <Reveal>
          <section id="projects" className="scroll-mt-28">
            <h2 className={heading}>Projects</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {profile.projects.map((project) => (
                <div key={project.name} className={card}>
                  {project.image && (
                    <img src={project.image} alt={`${project.name} screenshot`} className="mb-4 aspect-video w-full rounded-xl object-contain" />
                  )}
                  <h3 className="font-bold">{project.name}</h3>
                  <p className="mt-2 opacity-80">{project.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies?.map((tech) => (
                      <span key={tech} className="rounded-md bg-teal-900/40 px-2 py-1 text-xs">{tech}</span>
                    ))}
                  </div>
                                    <ProjectDetails name={project.name} role={project.role} features={project.features} />
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="contact" className={`scroll-mt-28 ${card}`}>
            <h2 className={heading}>Contact</h2>
            <p className="mt-3">Let’s build something together.</p>
            <a className="mt-3 inline-block text-teal-400 underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </section>
        </Reveal>
      </main>

      <details className="fixed bottom-4 right-4 z-20">
        <summary className="ml-auto w-fit cursor-pointer list-none rounded-full bg-teal-500 px-5 py-3 font-semibold text-black">
          Ask Troy AI
        </summary>
        <div className="mt-3 max-h-[70vh] w-[calc(100vw-2rem)] max-w-sm overflow-y-auto rounded-2xl border border-teal-700 bg-[#031c1b] p-4">
          <ChatBox />
        </div>
      </details>
    </>
  );
}