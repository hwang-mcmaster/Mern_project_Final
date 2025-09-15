import Navbar from "@/components/Navbar";
import ProjectList from "@/components/ProjectList";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <section className="container py-10 space-y-6">
        <h1 className="text-3xl font-bold">Hi, I’m Haobo — Portfolio</h1>
        <p className="text-slate-300 max-w-2xl">
          Systems-minded developer focusing on networking, OS, and data. Here are a few
          featured projects.
        </p>
        <ProjectList featuredOnly />
      </section>
    </main>
  );
}
