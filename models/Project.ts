import { Schema, model, models } from "mongoose";

const ProjectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    tags: [{ type: String }],
    repoUrl: { type: String },
    demoUrl: { type: String },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Project = models.Project || model("Project", ProjectSchema);
export default Project;
