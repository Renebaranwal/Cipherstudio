import mongoose, { Schema, Document } from "mongoose";

interface IFile extends Document {
  projectId: string;
  parentId: string | null;
  name: string;
  type: "file" | "folder";
  content?: string;
}

const FileSchema = new Schema<IFile>({
  projectId: { type: String, required: true },
  parentId: { type: String, default: null },
  name: { type: String, required: true },
  type: { type: String, enum: ["file", "folder"], required: true },
  content: { type: String, default: "" },
});

export default mongoose.model<IFile>("File", FileSchema);
