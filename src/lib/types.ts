export type AssetKind = "audio" | "coverArt" | "image" | "video";

export type ContentTone = "mysterious" | "emotional" | "high-energy";

export type Song = {
  id: string;
  title: string;
  releaseLink: string;
  createdAt: string;
  status: "draft" | "generated" | "scheduled";
};

export type Asset = {
  id: string;
  songId: string;
  kind: AssetKind;
  label: string;
  fileName: string;
  filePath: string;
  mimeType: string;
  createdAt: string;
};

export type CaptionVariant = {
  tone: ContentTone;
  text: string;
};

export type PostingRecommendation = "tiktok" | "instagram_reel" | "youtube_short";

export type GeneratedContent = {
  id: string;
  songId: string;
  conceptNumber: number;
  conceptTitle: string;
  hook: string;
  hooks: string[];
  shotIdea: string;
  shotList: string[];
  captions: CaptionVariant[];
  hashtags: string[];
  postingRecommendation: PostingRecommendation;
  createdAt: string;
};

export type ScheduledPost = {
  id: string;
  songId: string;
  generatedContentId: string;
  platform: "instagram_reel" | "tiktok" | "youtube_short";
  scheduledFor: string;
  status: "planned" | "ready" | "posted";
  createdAt: string;
};

export type PostResult = {
  id: string;
  scheduledPostId: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  clickThroughRate: number;
  watchTimeSeconds: number;
  createdAt: string;
};

export type AppDatabase = {
  songs: Song[];
  assets: Asset[];
  generatedContent: GeneratedContent[];
  scheduledPosts: ScheduledPost[];
  postResults: PostResult[];
};

export type DashboardMetrics = {
  totalSongs: number;
  totalAssets: number;
  generatedVariants: number;
  scheduledPosts: number;
  postedItems: number;
  totalViews: number;
  avgCtr: number;
};
