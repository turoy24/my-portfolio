"use client";
import { useProfile } from "../Shell";
import Skills from "../Skills";

export default function SkillsPage() {
  const p = useProfile();
  return <Skills skills={p.skills} projects={p.projects} />;
}