"use client";
import { useEffect, useState } from "react";
import { Project } from "@/types/project";

const empty: Project = {
  _id: undefined as any,
  slug: "",
  title: "",
  description: "",
  tags: [],
  repoUrl: "",
  demoUrl: "",
  featured: false,
};

export default function ProjectForm() {
  const [form, setForm] = useState<Project>(empty);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/projects", { cache: "no-store" });
    const data = await res.json();
    setProjects(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function createProject(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form }),
    });
    if (res.ok) {
      setForm(empty);
      load();
    } else {
      const err = await res.json();
      alert(JSON.stringify(err));
    }
  }

  async function updateProject(p: Project) {
    const res = await fetch(`/api/projects/${p._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(p),
    });
    if (res.ok) load();
  }

  async function deleteProject(id: string) {
    if (!confirm("Delete this project?")) return;
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (res.ok) load();
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <form onSubmit={createProject} className="space-y-3 p-4 rounded-2xl border border-slate-800">
        <h2 className="text-xl font-semibold">Create / Edit Project</h2>
        <input
          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700"
          placeholder="slug"
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          required
        />
        <input
          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700"
          placeholder="title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          className="w-full h-28 px-3 py-2 rounded bg-slate-900 border border-slate-700"
          placeholder="description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <input
          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700"
          placeholder="tags (comma separated)"
          value={form.tags?.join(", ")}
          onChange={(e) => setForm({ ...form, tags: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })}
        />
        <input
          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700"
          placeholder="repo url"
          value={form.repoUrl}
          onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
        />
        <input
          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700"
          placeholder="demo url"
          value={form.demoUrl}
          onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
        />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
          Featured
        </label>
        <button className="px-4 py-2 rounded bg-slate-100 text-black">Save</button>
      </form>

      <div className="space-y-3">
        <h2 className="text-xl font-semibold">Existing</h2>
        {loading ? <p>Loading…</p> : (
          <ul className="space-y-3">
            {projects.map((p) => (
              <li key={p._id} className="p-4 rounded-2xl border border-slate-800">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{p.title}</p>
                    <p className="text-sm text-slate-400">{p.slug}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 rounded border border-slate-700" onClick={() => updateProject({ ...p, featured: !p.featured })}>
                      {p.featured ? "Unfeature" : "Feature"}
                    </button>
                    <button className="px-3 py-1 rounded border border-red-700 text-red-300" onClick={() => deleteProject(p._id!)}>Delete</button>
                  </div>
                </div>
                <p className="text-sm text-slate-300 mt-2">{p.description}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
