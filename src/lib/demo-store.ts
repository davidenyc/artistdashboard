import { randomUUID } from "node:crypto";
import { generateSongContent } from "@/lib/content-machine";
import { env, hasSupabaseConfig } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase";
import type {
  AppDatabase,
  Asset,
  CaptionVariant,
  DashboardMetrics,
  GeneratedContent,
  PostResult,
  ScheduledPost,
  Song,
} from "@/lib/types";

const sampleCreatedAt = "2026-04-22T18:30:00.000Z";
const sampleSongId = "demo-song-midnight-wire";
const sampleGeneratedContent = generateSongContent({
  songId: sampleSongId,
  songTitle: "Midnight Wire",
});

const fallbackDatabase: AppDatabase = {
  songs: [
    {
      id: sampleSongId,
      title: "Midnight Wire",
      releaseLink: "https://open.spotify.com/track/demo-midnight-wire",
      createdAt: sampleCreatedAt,
      status: "scheduled",
    },
  ],
  assets: [
    {
      id: "demo-asset-cover",
      songId: sampleSongId,
      kind: "coverArt",
      label: "Cover art",
      fileName: "midnight-wire-cover.jpg",
      filePath: `${env.storageBucket}/demo/midnight-wire-cover.jpg`,
      mimeType: "image/jpeg",
      createdAt: sampleCreatedAt,
    },
    {
      id: "demo-asset-audio",
      songId: sampleSongId,
      kind: "audio",
      label: "Master audio",
      fileName: "midnight-wire.wav",
      filePath: `${env.storageBucket}/demo/midnight-wire.wav`,
      mimeType: "audio/wav",
      createdAt: sampleCreatedAt,
    },
  ],
  generatedContent: sampleGeneratedContent,
  scheduledPosts: [
    {
      id: "demo-scheduled-instagram",
      songId: sampleSongId,
      generatedContentId: sampleGeneratedContent[0]?.id ?? "demo-concept-1",
      platform: "instagram_reel",
      scheduledFor: "2026-04-24T16:00:00.000Z",
      status: "ready",
      createdAt: sampleCreatedAt,
    },
    {
      id: "demo-scheduled-tiktok",
      songId: sampleSongId,
      generatedContentId: sampleGeneratedContent[1]?.id ?? "demo-concept-2",
      platform: "tiktok",
      scheduledFor: "2026-04-25T19:30:00.000Z",
      status: "posted",
      createdAt: sampleCreatedAt,
    },
  ],
  postResults: [
    {
      id: "demo-result-tiktok",
      scheduledPostId: "demo-scheduled-tiktok",
      views: 18420,
      likes: 2310,
      comments: 142,
      shares: 318,
      saves: 406,
      clickThroughRate: 4.8,
      watchTimeSeconds: 12.6,
      createdAt: "2026-04-25T22:00:00.000Z",
    },
  ],
};

type SongRow = {
  id: string;
  title: string;
  release_link: string;
  created_at: string;
  status: Song["status"];
};

type AssetRow = {
  id: string;
  song_id: string;
  kind: Asset["kind"];
  label: string;
  file_name: string;
  file_path: string;
  mime_type: string;
  created_at: string;
};

type GeneratedContentRow = {
  id: string;
  song_id: string;
  concept_number: number;
  concept_title: string;
  hook: string;
  hooks: string[] | null;
  shot_idea: string;
  shot_list: string[] | null;
  captions: CaptionVariant[];
  hashtags: string[];
  posting_recommendation: GeneratedContent["postingRecommendation"];
  created_at: string;
};

type ScheduledPostRow = {
  id: string;
  song_id: string;
  generated_content_id: string;
  platform: ScheduledPost["platform"];
  scheduled_for: string;
  status: ScheduledPost["status"];
  created_at: string;
};

type PostResultRow = {
  id: string;
  scheduled_post_id: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  click_through_rate: number;
  watch_time_seconds: number;
  created_at: string;
};

const toSong = (row: SongRow): Song => ({
  id: row.id,
  title: row.title,
  releaseLink: row.release_link,
  createdAt: row.created_at,
  status: row.status,
});

const toAsset = (row: AssetRow): Asset => ({
  id: row.id,
  songId: row.song_id,
  kind: row.kind,
  label: row.label,
  fileName: row.file_name,
  filePath: row.file_path,
  mimeType: row.mime_type,
  createdAt: row.created_at,
});

const toGeneratedContent = (row: GeneratedContentRow): GeneratedContent => ({
  id: row.id,
  songId: row.song_id,
  conceptNumber: row.concept_number,
  conceptTitle: row.concept_title,
  hook: row.hook,
  hooks: row.hooks?.length ? row.hooks : [row.hook],
  shotIdea: row.shot_idea,
  shotList: row.shot_list?.length ? row.shot_list : [row.shot_idea],
  captions: row.captions,
  hashtags: row.hashtags,
  postingRecommendation: row.posting_recommendation ?? "tiktok",
  createdAt: row.created_at,
});

const toScheduledPost = (row: ScheduledPostRow): ScheduledPost => ({
  id: row.id,
  songId: row.song_id,
  generatedContentId: row.generated_content_id,
  platform: row.platform,
  scheduledFor: row.scheduled_for,
  status: row.status,
  createdAt: row.created_at,
});

const toPostResult = (row: PostResultRow): PostResult => ({
  id: row.id,
  scheduledPostId: row.scheduled_post_id,
  views: row.views,
  likes: row.likes,
  comments: row.comments,
  shares: row.shares,
  saves: row.saves,
  clickThroughRate: Number(row.click_through_rate),
  watchTimeSeconds: Number(row.watch_time_seconds),
  createdAt: row.created_at,
});

export const createId = (prefix?: string) => {
  void prefix;
  return randomUUID();
};

export const readDatabase = async (): Promise<AppDatabase> => {
  if (env.demoMode || !hasSupabaseConfig) {
    return fallbackDatabase;
  }

  const supabase = createSupabaseAdminClient();
  const [songsRes, assetsRes, generatedRes, scheduledRes, resultsRes] = await Promise.all([
    supabase.from("songs").select("*").order("created_at", { ascending: false }),
    supabase.from("assets").select("*").order("created_at", { ascending: false }),
    supabase.from("generated_content").select("*").order("created_at", { ascending: false }),
    supabase.from("scheduled_posts").select("*").order("scheduled_for", { ascending: true }),
    supabase.from("post_results").select("*").order("created_at", { ascending: false }),
  ]);

  if (songsRes.error) throw songsRes.error;
  if (assetsRes.error) throw assetsRes.error;
  if (generatedRes.error) throw generatedRes.error;
  if (scheduledRes.error) throw scheduledRes.error;
  if (resultsRes.error) throw resultsRes.error;

  return {
    songs: (songsRes.data ?? []).map((row) => toSong(row as SongRow)),
    assets: (assetsRes.data ?? []).map((row) => toAsset(row as AssetRow)),
    generatedContent: (generatedRes.data ?? []).map((row) =>
      toGeneratedContent(row as GeneratedContentRow),
    ),
    scheduledPosts: (scheduledRes.data ?? []).map((row) =>
      toScheduledPost(row as ScheduledPostRow),
    ),
    postResults: (resultsRes.data ?? []).map((row) => toPostResult(row as PostResultRow)),
  };
};

export const saveSongBundle = async ({
  song,
  assets,
  generatedContent,
}: {
  song: Song;
  assets: Asset[];
  generatedContent: GeneratedContent[];
}) => {
  const supabase = createSupabaseAdminClient();

  const { error: songError } = await supabase.from("songs").insert({
    id: song.id,
    title: song.title,
    release_link: song.releaseLink,
    created_at: song.createdAt,
    status: song.status,
  });

  if (songError) throw songError;

  if (assets.length > 0) {
    const { error: assetsError } = await supabase.from("assets").insert(
      assets.map((asset) => ({
        id: asset.id,
        song_id: asset.songId,
        kind: asset.kind,
        label: asset.label,
        file_name: asset.fileName,
        file_path: asset.filePath,
        mime_type: asset.mimeType,
        created_at: asset.createdAt,
      })),
    );

    if (assetsError) throw assetsError;
  }

  if (generatedContent.length > 0) {
    const { error: contentError } = await supabase.from("generated_content").insert(
      generatedContent.map((item) => ({
        id: item.id,
        song_id: item.songId,
        concept_number: item.conceptNumber,
        concept_title: item.conceptTitle,
        hook: item.hook,
        hooks: item.hooks,
        shot_idea: item.shotIdea,
        shot_list: item.shotList,
        captions: item.captions,
        hashtags: item.hashtags,
        posting_recommendation: item.postingRecommendation,
        created_at: item.createdAt,
      })),
    );

    if (contentError) throw contentError;
  }

  return song;
};

export const getGeneratedContentById = async (generatedContentId: string) => {
  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("generated_content")
    .select("*")
    .eq("id", generatedContentId)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return toGeneratedContent(data as GeneratedContentRow);
};

export const replaceSongGeneratedContent = async ({
  songId,
  generatedContent,
}: {
  songId: string;
  generatedContent: GeneratedContent[];
}) => {
  const supabase = createSupabaseAdminClient();
  const { data: existingRows, error: existingError } = await supabase
    .from("generated_content")
    .select("id, concept_number")
    .eq("song_id", songId);

  if (existingError) throw existingError;

  const sortedExisting = [...(existingRows ?? [])].sort(
    (a, b) => a.concept_number - b.concept_number,
  );

  for (const [index, item] of generatedContent.entries()) {
    const existing = sortedExisting[index];
    const payload = {
      id: existing?.id ?? item.id,
      song_id: item.songId,
      concept_number: item.conceptNumber,
      concept_title: item.conceptTitle,
      hook: item.hook,
      hooks: item.hooks,
      shot_idea: item.shotIdea,
      shot_list: item.shotList,
      captions: item.captions,
      hashtags: item.hashtags,
      posting_recommendation: item.postingRecommendation,
      created_at: item.createdAt,
    };

    if (existing) {
      const { error: updateError } = await supabase
        .from("generated_content")
        .update(payload)
        .eq("id", existing.id);

      if (updateError) throw updateError;
    } else {
      const { error: insertError } = await supabase.from("generated_content").insert(payload);

      if (insertError) throw insertError;
    }
  }

  const { error: songError } = await supabase
    .from("songs")
    .update({ status: generatedContent.length > 0 ? "generated" : "draft" })
    .eq("id", songId);

  if (songError) throw songError;

  return generatedContent;
};

export const getSongDetail = async (songId: string) => {
  const db = await readDatabase();
  const song = db.songs.find((entry) => entry.id === songId) ?? null;

  if (!song) {
    return null;
  }

  return {
    song,
    coverArt: db.assets.find((asset) => asset.songId === songId && asset.kind === "coverArt") ?? null,
    assets: db.assets.filter((asset) => asset.songId === songId),
    generatedContent: db.generatedContent
      .filter((item) => item.songId === songId)
      .sort((a, b) => a.conceptNumber - b.conceptNumber),
    scheduledPosts: db.scheduledPosts.filter((item) => item.songId === songId),
    postResults: db.postResults.filter((result) => {
      const scheduledPost = db.scheduledPosts.find((post) => post.id === result.scheduledPostId);
      return scheduledPost?.songId === songId;
    }),
  };
};

export const saveScheduledPost = async (scheduledPost: ScheduledPost) => {
  const supabase = createSupabaseAdminClient();

  const { error } = await supabase.from("scheduled_posts").insert({
    id: scheduledPost.id,
    song_id: scheduledPost.songId,
    generated_content_id: scheduledPost.generatedContentId,
    platform: scheduledPost.platform,
    scheduled_for: scheduledPost.scheduledFor,
    status: scheduledPost.status,
    created_at: scheduledPost.createdAt,
  });

  if (error) throw error;

  await supabase
    .from("songs")
    .update({ status: "scheduled" })
    .eq("id", scheduledPost.songId)
    .eq("status", "generated");

  return scheduledPost;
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

  return {
    songs: db.songs,
    generatedContent: db.generatedContent,
    scheduledPosts: db.scheduledPosts.map((scheduledPost) => ({
      ...scheduledPost,
      song: db.songs.find((song) => song.id === scheduledPost.songId) ?? null,
      content:
        db.generatedContent.find((item) => item.id === scheduledPost.generatedContentId) ?? null,
      result: db.postResults.find((item) => item.scheduledPostId === scheduledPost.id) ?? null,
    })),
  };
};

export const getAnalyticsView = async () => {
  const db = await readDatabase();

  return {
    results: db.postResults.map((result) => {
      const scheduledPost =
        db.scheduledPosts.find((item) => item.id === result.scheduledPostId) ?? null;
      const song = scheduledPost
        ? db.songs.find((entry) => entry.id === scheduledPost.songId) ?? null
        : null;
      const content = scheduledPost
        ? db.generatedContent.find((entry) => entry.id === scheduledPost.generatedContentId) ??
          null
        : null;

      return {
        result,
        scheduledPost,
        song,
        content,
      };
    }),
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
