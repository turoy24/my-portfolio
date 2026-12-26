"use client";
import { useProfile } from "../Shell";

export default function Contact() {
  const p = useProfile();
  return (
    <section id="contact" className="rounded-2xl border p-6">
      <h2 className="text-2xl font-semibold text-teal-400">Contact</h2>
      <p className="mt-4">Let’s build something together.</p>
      <a className="text-teal-400 underline" href={`mailto:${p.email}`}>{p.email}</a>
    </section>
  );
}