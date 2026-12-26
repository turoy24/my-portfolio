"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ChatBox from "./ChatBox";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export type Profile = {
  name: string; title: string; about: string; education: string;
  github: string; email: string; skills: string[];
  projects: {
    name: string; description: string; image?: string;
    technologies?: string[]; role?: string; features?: string[];
  }[];
};

const empty: Profile = {
  name: "", title: "", about: "", education: "",
  github: "", email: "", skills: [], projects: [],
};

const ProfileContext = createContext<Profile>(empty);
export const useProfile = () => useContext(ProfileContext);

const links = [["/", "Home"], ["/about", "About"], ["/skills", "Skills"], ["/projects", "Projects"], ["/contact", "Contact"]];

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