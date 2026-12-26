"use client";
import { useProfile } from "../Shell";
import ProjectDetails from "../ProjectDetails";

export default function Projects() {
  const p = useProfile();
  return (
    <section id="projects">
      <h2 className="text-2xl font-semibold text-teal-400">Projects</h2>
      <div className="grid mt-4 gap-4">
        {p.projects.map((project) => (
          <div key={project.name} className="rounded-2xl border p-5">
            {project.image && <img src={project.image} alt={`${project.name} screenshot`} className="mb-4 w-full rounded-xl" />}
            <h3 className="font-bold">{project.name}</h3>
            <p className="mt-2">{project.description}</p>
            <p className="mt-2 text-sm text-teal-300">{project.technologies?.join(" · ")}</p>
            <ProjectDetails name={project.name} role={project.role} features={project.features} />
          </div>
        ))}
      </div>
    </section>
  );
}