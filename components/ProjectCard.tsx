import { Project } from "@/types/project";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 hover:shadow-lg transition">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        {project.featured ? (
          <span className="text-xs px-2 py-1 rounded bg-emerald-600/20 border border-emerald-600/40">Featured</span>
        ) : null}
      </div>
      <p className="mt-2 text-slate-300">{project.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.tags?.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded border border-slate-700">{t}</span>
        ))}
      </div>
      <div className="mt-4 flex gap-3">
        {project.repoUrl && (
          <a className="underline" href={project.repoUrl} target="_blank" rel="noreferrer">Repo</a>
        )}
        {project.demoUrl && (
          <a className="underline" href={project.demoUrl} target="_blank" rel="noreferrer">Live</a>
        )}
      </div>
    </article>
  );
}
