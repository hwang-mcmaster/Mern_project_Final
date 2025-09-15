import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import { projectSchema } from "@/utils/zod";

export async function GET() {
  await connectToDB();
  const projects = await Project.find().sort({ createdAt: -1 });
  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  await connectToDB();
  const body = await req.json();
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const exists = await Project.findOne({ slug: parsed.data.slug });
  if (exists) {
    return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
  }
  const created = await Project.create(parsed.data);
  return NextResponse.json(created, { status: 201 });
}
