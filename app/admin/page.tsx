"use client";
import { useSession, signIn, signOut } from "next-auth/react";
import Navbar from "@/components/Navbar";
import ProjectForm from "@/components/ProjectForm";

export default function AdminPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <main className="container py-10">
        <p>Loading…</p>
      </main>
    );
  }

  if (!session) {
    return (
      <main>
        <Navbar />
        <section className="container py-10 space-y-6">
          <h1 className="text-2xl font-bold">Admin</h1>
          <p className="text-slate-300">Sign in to manage projects.</p>
          <button onClick={() => signIn("github")} className="px-4 py-2 rounded bg-slate-100 text-black">Sign in with GitHub</button>
        </section>
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <section className="container py-10 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin</h1>
          <button onClick={() => signOut()} className="px-4 py-2 rounded border border-slate-500">Sign out</button>
        </div>
        <ProjectForm />
      </section>
    </main>
  );
}
