"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ChatBox from "./ChatBox";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export type Profile = {
  name: string; 
  title: string; 
  about: string; 
  education: string;
  github: string; 
  email: string; 
  skills: string[];
  interests: string[];
  facebook: string; 
  phone: string;
  projects: {
    name: string; 
    description: string; 
    image?: string;
    technologies?: string[]; 
    role?: string; 
    features?: string[];
  }[];
};

const empty: Profile = {
  name: "", title: "", about: "", education: "",
  github: "", email: "", facebook: "", phone: "",
  skills: [], interests: [], projects: [],
};

const ProfileContext = createContext<Profile>(empty);
export const useProfile = () => useContext(ProfileContext);

const links = [["#home", "Home"], ["#about", "About"], ["#skills", "Skills"], ["#projects", "Projects"], ["#feedback", "Feedback"], ["#contact", "Contact"]];

export default function Shell({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<Profile>(empty);
  const path = usePathname();

  useEffect(() => {
    fetch(`${API_URL}/api/profile`).then((r) => r.json()).then(setProfile);
  }, []);

  return (
    <ProfileContext.Provider value={profile}>
      <nav className="sticky top-0 z-10 border-b border-teal-900 bg-[#04110f]/80">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <Link href="/" className="font-bold">
            <span className="mr-2 rounded-lg bg-teal-400 px-2 py-1 text-black">TD</span>
            {profile.name}
          </Link>
          <div className="flex flex-wrap gap-4 text-sm">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className={path === href ? "border-b-2 border-teal-400 text-teal-400" : ""}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 pt-10 pb-28">{children}</main>

        <footer id="contact" className="border-t border-teal-900 bg-[#04110f]/80">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 py-10 md:grid-cols-3">
          <div>
            <p className="font-bold text-teal-400">{profile.name}</p>
            <p className="mt-2 text-sm opacity-70">{profile.title}</p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <p className="font-bold">Explore</p>
            {links.slice(0, -1).map(([href, label]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </div>

          <div>
            <p className="font-bold">Let’s build something together</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <a href={`mailto:${profile.email}`} className="rounded-full bg-teal-500 px-4 py-2 font-semibold text-black">Email me</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-teal-500 px-4 py-2">GitHub</a>
              <a href={profile.facebook} target="_blank" rel="noreferrer" className="rounded-full border border-teal-500 px-4 py-2">Facebook</a>
              {profile.phone && (
                <a href={`tel:${profile.phone}`} className="rounded-full border border-teal-500 px-4 py-2">{profile.phone}</a>
              )}
            </div>
          </div>
        </div>
        <p className="border-t border-teal-900 px-6 pt-4 pb-24 text-center text-xs opacity-60">
          © 2026 {profile.name}
        </p>
      </footer>

      <details className="fixed bottom-4 right-4 z-20">
        <summary className="ml-auto w-fit cursor-pointer list-none rounded-full bg-teal-500 px-5 py-3 font-semibold text-black">
          Ask Troy AI
        </summary>
        <div className="mt-3 max-h-[70vh] w-[calc(100vw-2rem)] max-w-sm overflow-y-auto rounded-2xl border border-teal-700 bg-[#031c1b] p-4">
          <ChatBox />
        </div>
      </details>
    </ProfileContext.Provider>
  );
}