"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminSession, signInAdmin, signOutAdmin } from "@/lib/auth";
import { generateSongContent } from "@/lib/content-machine";
import {
  createId,
  getGeneratedContentById,
  getSongDetail,
  replaceSongGeneratedContent,
  saveScheduledPost,
  saveSongBundle,
} from "@/lib/demo-store";
import { saveUploadedFile } from "@/lib/uploads";
import type { Asset, ScheduledPost, Song } from "@/lib/types";

export const loginAction = async (formData: FormData) => {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();

  const { error } = await signInAdmin({ email, password });

  if (error) {
    redirect("/login?error=invalid");
  }
  redirect("/dashboard");
};

export const logoutAction = async () => {
  await signOutAdmin();
  redirect("/login");
};

export const uploadSongAction = async (formData: FormData) => {
  await requireAdminSession();

  const title = String(formData.get("title") ?? "").trim();
  const releaseLink = String(formData.get("releaseLink") ?? "").trim();
  const audioFile = formData.get("audioFile");
  const coverArt = formData.get("coverArt");
  const assetFiles = formData.getAll("assetFiles");

  if (!title || !releaseLink || !(audioFile instanceof File) || !(coverArt instanceof File)) {
    redirect("/upload?error=missing");
  }

  const songId = createId("song");
  const assets: Asset[] = [];
  const now = new Date().toISOString();

  const audioUpload = await saveUploadedFile(audioFile, songId);
  assets.push({
    id: createId("asset"),
    songId,
    kind: "audio",
    label: "Primary audio",
    fileName: audioUpload.fileName,
    filePath: audioUpload.filePath,
    mimeType: audioUpload.mimeType,
    createdAt: now,
  });

  const coverUpload = await saveUploadedFile(coverArt, songId);
  assets.push({
    id: createId("asset"),
    songId,
    kind: "coverArt",
    label: "Cover art",
    fileName: coverUpload.fileName,
    filePath: coverUpload.filePath,
    mimeType: coverUpload.mimeType,
    createdAt: now,
  });

  const additionalFiles = assetFiles.filter(
    (item): item is File => item instanceof File && item.size > 0,
  );

  for (const file of additionalFiles) {
    const upload = await saveUploadedFile(file, songId);
    assets.push({
      id: createId("asset"),
      songId,
      kind: upload.mimeType.startsWith("video/") ? "video" : "image",
      label: `Supporting asset ${assets.length - 1}`,
      fileName: upload.fileName,
      filePath: upload.filePath,
      mimeType: upload.mimeType,
      createdAt: now,
    });
  }

  const song: Song = {
    id: songId,
    title,
    releaseLink,
    createdAt: now,
    status: "generated",
  };

  const generatedContent = generateSongContent({
    songId,
    songTitle: title,
  });

  await saveSongBundle({
    song,
    assets,
    generatedContent,
  });

  revalidatePath("/dashboard");
  revalidatePath("/upload");
  revalidatePath("/library");
  revalidatePath("/scheduler");
  revalidatePath(`/songs/${songId}`);
  redirect(`/songs/${songId}?created=1`);
};

export const schedulePostAction = async (formData: FormData) => {
  await requireAdminSession();

  const generatedContentId = String(formData.get("generatedContentId") ?? "");
  const platform = String(formData.get("platform") ?? "") as ScheduledPost["platform"];
  const scheduledFor = String(formData.get("scheduledFor") ?? "");

  if (!generatedContentId || !platform || !scheduledFor) {
    redirect("/scheduler?error=missing");
  }

  const content = await getGeneratedContentById(generatedContentId);

  if (!content) {
    redirect("/scheduler?error=missing");
  }

  await saveScheduledPost({
    id: createId("schedule"),
    songId: content.songId,
    generatedContentId,
    platform,
    scheduledFor: new Date(scheduledFor).toISOString(),
    status: "planned",
    createdAt: new Date().toISOString(),
  });

  revalidatePath("/dashboard");
  revalidatePath("/library");
  revalidatePath("/scheduler");
  revalidatePath(`/songs/${content.songId}`);
  redirect("/scheduler?scheduled=1");
};

export const generateContentIdeasAction = async (formData: FormData) => {
  await requireAdminSession();

  const songId = String(formData.get("songId") ?? "").trim();

  if (!songId) {
    redirect("/library");
  }

  const detail = await getSongDetail(songId);

  if (!detail) {
    redirect("/library");
  }

  const generatedContent = generateSongContent({
    songId: detail.song.id,
    songTitle: detail.song.title,
  });

  await replaceSongGeneratedContent({
    songId: detail.song.id,
    generatedContent,
  });

  revalidatePath("/dashboard");
  revalidatePath("/library");
  revalidatePath("/scheduler");
  revalidatePath(`/songs/${detail.song.id}`);
  redirect(`/songs/${detail.song.id}?generated=1`);
};
