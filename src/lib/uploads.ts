import path from "node:path";
import { createId } from "@/lib/demo-store";
import { env } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase";

const sanitize = (value: string) => value.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();

export const saveUploadedFile = async (file: File, folder: string) => {
  if (!file.name || file.size === 0) {
    throw new Error("Uploaded file is empty.");
  }

  const extension = path.extname(file.name);
  const storagePath = `${folder}/${createId("upload")}${extension ? sanitize(extension) : ""}`;
  const supabase = createSupabaseAdminClient();

  const { error } = await supabase.storage
    .from(env.storageBucket)
    .upload(storagePath, Buffer.from(await file.arrayBuffer()), {
      contentType: file.type || "application/octet-stream",
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from(env.storageBucket).getPublicUrl(storagePath);

  return {
    fileName: file.name,
    filePath: data.publicUrl,
    mimeType: file.type || "application/octet-stream",
  };
};
