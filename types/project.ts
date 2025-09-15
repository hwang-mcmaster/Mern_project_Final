export type Project = {
  _id?: string;
  slug: string;
  title: string;
  description: string;
  tags?: string[];
  repoUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  createdAt?: string;
  updatedAt?: string;
};
