"use client";

import { useProfile } from "./Shell";
import { Typing, Reveal } from "./Effects";
import About from "./about/page";
import Skills from "./skills/page";
import Projects from "./projects/page";
import Photo from "./Photo";
import Feedback from "./Feedback";

export default function Home() {
  const p = useProfile();
  return (
    <div className="space-y-24">
      <section id="home" className="hero grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="font-bold">Hi, I’m <span>{p.name}</span></h1>
          <p className="mt-4 text-lg font-semibold">{p.title}</p>
          <p className="mt-2 min-h-14 text-lg">I build <Typing /></p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a href="#projects" className="rounded-full bg-teal-500 px-5 py-2 font-semibold text-black">View my projects</a>
            <a href={p.github} target="_blank" rel="noreferrer" className="rounded-full border border-teal-500 px-5 py-2">GitHub</a>
            <a href="/resume.pdf" download className="rounded-full border border-teal-500 px-5 py-2">Download CV</a>
          </div>
        </div>
       <Photo spot="home" />
      </section>

      <div id="about"><About /></div>
      <Reveal><Skills /></Reveal>
      <Reveal><Projects /></Reveal>
      <Reveal><Feedback /></Reveal>
    </div>
  );
}