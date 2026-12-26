const profile = {
  name: "Your Name",
  title: "IT Student, Software Development",
  about: "Write two or three sentences about yourself.",
  skills: ["Python", "FastAPI", "Next.js"],
  projects: [
    { name: "Project name", description: "What it does and what you did." },
  ],
};

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl space-y-12 p-6">
      <section>
        <h1 className="text-4xl font-bold">{profile.name}</h1>
        <p className="mt-2">{profile.title}</p>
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
    </main>
  );
}