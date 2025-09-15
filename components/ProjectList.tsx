import { Project } from "@/types/project";
import ProjectCard from "./ProjectCard";

export default async function ProjectList({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/projects`, { cache: "no-store" });
  const projects: Project[] = await res.json();
  const list = featuredOnly ? projects.filter(p => p.featured) : projects;
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {list.map(p => <ProjectCard key={p._id} project={p} />)}
    </div>
  );
}
