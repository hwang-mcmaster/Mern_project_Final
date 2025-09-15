"use client";
import Link from "next/link";
import { useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  return (
    <header className="border-b border-slate-800/60">
      <nav className="container py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">Haobo.dev</Link>
        <div className="flex items-center gap-4 text-slate-300">
          <Link href="/projects">Projects</Link>
          {session ? <Link href="/admin">Admin</Link> : null}
          <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </nav>
    </header>
  );
}
