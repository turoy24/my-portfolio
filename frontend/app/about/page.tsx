"use client";
import { useProfile } from "../Shell";

export default function About() {
  const p = useProfile();
  return (
    <section id="about" className="rounded-2xl border p-6">
      <h2 className="text-2xl font-semibold text-teal-400">About me</h2>
      <p className="mt-4">{p.about}</p>
      <h3 className="mt-6 font-bold">Education</h3>
      <p>{p.education}</p>
    </section>
  );
}