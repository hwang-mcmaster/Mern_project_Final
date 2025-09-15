import { z } from "zod";

export const projectSchema = z.object({
  slug: z.string().min(2).max(64).regex(/^[a-z0-9-]+$/),
  title: z.string().min(2).max(120),
  description: z.string().min(4).max(2000),
  tags: z.array(z.string()).optional(),
  repoUrl: z.string().url().optional().or(z.literal("")),
  demoUrl: z.string().url().optional().or(z.literal("")),
  featured: z.boolean().optional(),
});
