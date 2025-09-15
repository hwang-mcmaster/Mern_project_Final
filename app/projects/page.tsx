import Navbar from "@/components/Navbar";
import ProjectList from "@/components/ProjectList";

export default function ProjectsPage() {
  return (
    <main>
      <Navbar />
      <section className="container py-10 space-y-6">
        <h1 className="text-3xl font-bold">All Projects</h1>
        <ProjectList />
      </section>
    </main>
  );
}
