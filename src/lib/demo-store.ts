import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { seedDatabase } from "@/lib/seed";
import type {
  AppDatabase,
  Asset,
  DashboardMetrics,
  GeneratedContent,
  ScheduledPost,
  Song,
} from "@/lib/types";

const dataDir = path.join(process.cwd(), "data");
const uploadsDir = path.join(process.cwd(), "public", "uploads");
const dbPath = path.join(dataDir, "demo-db.json");

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const ensureDirs = async () => {
  await mkdir(dataDir, { recursive: true });
  await mkdir(uploadsDir, { recursive: true });
};

export const ensureDemoDatabase = async () => {
  await ensureDirs();

  try {
    await readFile(dbPath, "utf8");
  } catch {
    await writeFile(dbPath, JSON.stringify(seedDatabase, null, 2), "utf8");
  }
};

export const readDatabase = async (): Promise<AppDatabase> => {
  await ensureDemoDatabase();
  const file = await readFile(dbPath, "utf8");
  return JSON.parse(file) as AppDatabase;
};

export const writeDatabase = async (db: AppDatabase) => {
  await ensureDemoDatabase();
  await writeFile(dbPath, JSON.stringify(db, null, 2), "utf8");
};

export const createId = (prefix: string) =>
  `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

export const saveSongBundle = async ({
  song,
  assets,
  generatedContent,
}: {
  song: Song;
  assets: Asset[];
  generatedContent: GeneratedContent[];
}) => {
  const db = await readDatabase();

  db.songs.unshift(song);
  db.assets.unshift(...assets);
  db.generatedContent.unshift(...generatedContent);

  await writeDatabase(db);
  return clone(song);
};

export const saveScheduledPost = async (scheduledPost: ScheduledPost) => {
  const db = await readDatabase();
  db.scheduledPosts.unshift(scheduledPost);

  const song = db.songs.find((entry) => entry.id === scheduledPost.songId);
  if (song && song.status === "generated") {
    song.status = "scheduled";
  }

  await writeDatabase(db);
  return clone(scheduledPost);
};

export const getDashboardMetrics = async (): Promise<DashboardMetrics> => {
  const db = await readDatabase();
  const totalViews = db.postResults.reduce((sum, item) => sum + item.views, 0);
  const avgCtr =
    db.postResults.length === 0
      ? 0
      : db.postResults.reduce((sum, item) => sum + item.clickThroughRate, 0) /
        db.postResults.length;

  return {
    totalSongs: db.songs.length,
    totalAssets: db.assets.length,
    generatedVariants: db.generatedContent.length,
    scheduledPosts: db.scheduledPosts.length,
    postedItems: db.scheduledPosts.filter((item) => item.status === "posted").length,
    totalViews,
    avgCtr,
  };
};

export const getLibraryView = async () => {
  const db = await readDatabase();

  return db.songs.map((song) => ({
    song,
    coverArt:
      db.assets.find((asset) => asset.songId === song.id && asset.kind === "coverArt") ?? null,
    assets: db.assets.filter((asset) => asset.songId === song.id),
    generatedContent: db.generatedContent.filter((item) => item.songId === song.id),
    scheduledPosts: db.scheduledPosts.filter((item) => item.songId === song.id),
  }));
};

export const getSchedulerView = async () => {
  const db = await readDatabase();
  const scheduledPosts = db.scheduledPosts.map((scheduledPost) => ({
    ...scheduledPost,
    song: db.songs.find((song) => song.id === scheduledPost.songId) ?? null,
    content:
      db.generatedContent.find((item) => item.id === scheduledPost.generatedContentId) ?? null,
    result: db.postResults.find((item) => item.scheduledPostId === scheduledPost.id) ?? null,
  }));

  return {
    songs: db.songs,
    generatedContent: db.generatedContent,
    scheduledPosts,
  };
};

export const getAnalyticsView = async () => {
  const db = await readDatabase();

  const rows = db.postResults.map((result) => {
    const scheduledPost =
      db.scheduledPosts.find((item) => item.id === result.scheduledPostId) ?? null;
    const song = scheduledPost
      ? db.songs.find((entry) => entry.id === scheduledPost.songId) ?? null
      : null;
    const content = scheduledPost
      ? db.generatedContent.find((entry) => entry.id === scheduledPost.generatedContentId) ?? null
      : null;

    return {
      result,
      scheduledPost,
      song,
      content,
    };
  });

  return {
    results: rows,
    metricsSchema: [
      { name: "views", description: "Top-of-funnel reach from short-form posts." },
      { name: "likes", description: "Fast quality signal for creative resonance." },
      { name: "comments", description: "Depth of audience response and conversation." },
      { name: "shares", description: "Virality and recommendation strength." },
      { name: "saves", description: "Repeat intent and replay value." },
      { name: "clickThroughRate", description: "Traffic quality from content to release link." },
      { name: "watchTimeSeconds", description: "Retention and hook performance." },
    ],
  };
};
