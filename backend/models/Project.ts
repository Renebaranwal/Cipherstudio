import { Schema, model } from "mongoose";

const ProjectSchema = new Schema({
  userId: { type: String, required: true },
  name: { type: String, required: true },
  files: { type: Array, default: [] },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default model("Project", ProjectSchema);
