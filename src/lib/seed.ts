import type { AppDatabase } from "@/lib/types";

const now = new Date();

const isoDaysAgo = (days: number) => {
  const date = new Date(now);
  date.setDate(now.getDate() - days);
  return date.toISOString();
};

const isoDaysAhead = (days: number) => {
  const date = new Date(now);
  date.setDate(now.getDate() + days);
  return date.toISOString();
};

export const seedDatabase: AppDatabase = {
  songs: [
    {
      id: "song_midnight-wire",
      title: "Midnight Wire",
      releaseLink: "https://example.com/midnight-wire",
      createdAt: isoDaysAgo(7),
      status: "scheduled",
    },
    {
      id: "song_neon-heart",
      title: "Neon Heart",
      releaseLink: "https://example.com/neon-heart",
      createdAt: isoDaysAgo(2),
      status: "generated",
    },
  ],
  assets: [
    {
      id: "asset_audio_midnight-wire",
      songId: "song_midnight-wire",
      kind: "audio",
      label: "Master audio",
      fileName: "midnight-wire.wav",
      filePath: "/demo/audio-wave.svg",
      mimeType: "audio/wav",
      createdAt: isoDaysAgo(7),
    },
    {
      id: "asset_cover_midnight-wire",
      songId: "song_midnight-wire",
      kind: "coverArt",
      label: "Cover art",
      fileName: "midnight-wire-cover.jpg",
      filePath: "/demo/cover-midnight.svg",
      mimeType: "image/svg+xml",
      createdAt: isoDaysAgo(7),
    },
    {
      id: "asset_clip_midnight-wire",
      songId: "song_midnight-wire",
      kind: "video",
      label: "City lights teaser",
      fileName: "city-lights.mp4",
      filePath: "/demo/video-placeholder.svg",
      mimeType: "video/mp4",
      createdAt: isoDaysAgo(6),
    },
    {
      id: "asset_cover_neon-heart",
      songId: "song_neon-heart",
      kind: "coverArt",
      label: "Cover art",
      fileName: "neon-heart-cover.jpg",
      filePath: "/demo/cover-neon.svg",
      mimeType: "image/svg+xml",
      createdAt: isoDaysAgo(2),
    },
  ],
  generatedContent: [
    {
      id: "content_midnight-wire_1",
      songId: "song_midnight-wire",
      conceptNumber: 1,
      conceptTitle: "After-hours signal",
      hook: "Start on the empty street, then cut the beat in as the lights flicker alive.",
      shotIdea: "Night driving clips, dashboard closeups, slow reveal of the cover art.",
      captions: [
        {
          tone: "mysterious",
          text: "Some songs don’t arrive. They find you after midnight. 'Midnight Wire' is live now.",
        },
        {
          tone: "emotional",
          text: "Made this for the nights that feel loud and lonely at the same time. 'Midnight Wire' is out now.",
        },
        {
          tone: "high-energy",
          text: "Flip the volume all the way up. 'Midnight Wire' just landed and it’s built for night drives.",
        },
      ],
      hashtags: ["#MidnightWire", "#NewMusic", "#NightDrive", "#IndieArtist", "#NowPlaying"],
      createdAt: isoDaysAgo(7),
    },
    {
      id: "content_midnight-wire_2",
      songId: "song_midnight-wire",
      conceptNumber: 2,
      conceptTitle: "Lyric confession",
      hook: "Overlay the hardest-hitting lyric on a still frame, then let the chorus answer it.",
      shotIdea: "Minimal lyric card, moody portrait, hard cut into chorus audio.",
      captions: [
        {
          tone: "mysterious",
          text: "You only need one line to know where this song lives.",
        },
        {
          tone: "emotional",
          text: "This lyric held the whole song together for me. Maybe it hits you too.",
        },
        {
          tone: "high-energy",
          text: "If this lyric doesn’t make you jump to the chorus, nothing will.",
        },
      ],
      hashtags: ["#Songwriter", "#Lyrics", "#MusicReel", "#ArtistOnTheRise", "#ReleaseDay"],
      createdAt: isoDaysAgo(7),
    },
    {
      id: "content_neon-heart_1",
      songId: "song_neon-heart",
      conceptNumber: 1,
      conceptTitle: "Color rush teaser",
      hook: "Open on saturated visuals and reveal the title card on the drop.",
      shotIdea: "Fast-cut performance clips with bold neon overlays.",
      captions: [
        {
          tone: "mysterious",
          text: "A little glow, a little chaos, and a song that refuses to sit still.",
        },
        {
          tone: "emotional",
          text: "I wanted this one to feel like falling for the same person twice.",
        },
        {
          tone: "high-energy",
          text: "This one was made to hit before you even finish scrolling.",
        },
      ],
      hashtags: ["#NeonHeart", "#PopMusic", "#ArtistContent", "#ShortFormVideo", "#MusicMarketing"],
      createdAt: isoDaysAgo(2),
    },
  ],
  scheduledPosts: [
    {
      id: "schedule_midnight-wire_1",
      songId: "song_midnight-wire",
      generatedContentId: "content_midnight-wire_1",
      platform: "instagram_reel",
      scheduledFor: isoDaysAhead(1),
      status: "planned",
      createdAt: isoDaysAgo(1),
    },
    {
      id: "schedule_midnight-wire_2",
      songId: "song_midnight-wire",
      generatedContentId: "content_midnight-wire_2",
      platform: "tiktok",
      scheduledFor: isoDaysAgo(1),
      status: "posted",
      createdAt: isoDaysAgo(3),
    },
  ],
  postResults: [
    {
      id: "result_midnight-wire_2",
      scheduledPostId: "schedule_midnight-wire_2",
      views: 12840,
      likes: 1322,
      comments: 84,
      shares: 140,
      saves: 211,
      clickThroughRate: 4.8,
      watchTimeSeconds: 11.7,
      createdAt: isoDaysAgo(1),
    },
  ],
};
