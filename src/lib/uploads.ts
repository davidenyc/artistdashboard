import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createId } from "@/lib/demo-store";

const uploadRoot = path.join(process.cwd(), "public", "uploads");

const sanitize = (value: string) => value.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();

export const saveUploadedFile = async (file: File, folder: string) => {
  if (!file.name || file.size === 0) {
    throw new Error("Uploaded file is empty.");
  }

  const bytes = await file.arrayBuffer();
  const extension = path.extname(file.name);
  const targetDir = path.join(uploadRoot, folder);
  const targetPath = path.join(targetDir, `${createId("upload")}${sanitize(extension)}`);

  await mkdir(targetDir, { recursive: true });
  await writeFile(targetPath, Buffer.from(bytes));

  return {
    fileName: file.name,
    filePath: targetPath.replace(path.join(process.cwd(), "public"), ""),
    mimeType: file.type || "application/octet-stream",
  };
};
