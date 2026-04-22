import { randomUUID } from "node:crypto";
import type { GeneratedContent, PostingRecommendation } from "@/lib/types";

type SongGenerationInput = {
  songId: string;
  songTitle: string;
};

type ConceptBlueprint = {
  conceptTitle: string;
  hooks: string[];
  shotList: string[];
  captions: {
    mysterious: string;
    emotional: string;
    "high-energy": string;
  };
  hashtags: string[];
  postingRecommendation: PostingRecommendation;
};

const normalizeTag = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join("");

const createConceptBlueprints = ({ songTitle }: SongGenerationInput): ConceptBlueprint[] => {
  const baseTag = normalizeTag(songTitle) || "NewRelease";

  return [
    {
      conceptTitle: "Cinematic opener",
      hooks: [
        `If '${songTitle}' had a trailer, this would be the first frame.`,
        `Three seconds into '${songTitle}' and the whole mood changes.`,
        `The fastest way to understand '${songTitle}' is to feel the first drop.`,
      ],
      shotList: [
        "Open on cover art or title card for instant recognition.",
        "Cut to strongest performance or lifestyle visual on beat.",
        "Show one bold lyric or mood phrase on screen.",
        "End with release link CTA and artist tag.",
      ],
      captions: {
        mysterious: `Some songs explain themselves. '${songTitle}' makes you chase the feeling.`,
        emotional: `I made '${songTitle}' for the moments that hit before you have words for them.`,
        "high-energy": `This is your sign to hit play on '${songTitle}' and run it all the way up.`,
      },
      hashtags: [`#${baseTag}`, "#NewMusic", "#SongDrop", "#CinematicEdit", "#NowPlaying"],
      postingRecommendation: "instagram_reel",
    },
    {
      conceptTitle: "Lyric spotlight",
      hooks: [
        `One line from '${songTitle}' can carry the whole post.`,
        `This lyric is the part people will repeat back from '${songTitle}'.`,
        `Pause on this line, then let '${songTitle}' answer it.`,
      ],
      shotList: [
        "Start on a close crop or static hero frame.",
        "Animate the key lyric in sync with the vocal.",
        "Cut into chorus or strongest instrumental transition.",
        "Close with a simple listen-now CTA.",
      ],
      captions: {
        mysterious: `The line that unlocked '${songTitle}' is hiding in plain sight.`,
        emotional: `This lyric from '${songTitle}' still lands on me every single time.`,
        "high-energy": `If this line from '${songTitle}' doesn’t make you spin the full track, nothing will.`,
      },
      hashtags: [`#${baseTag}`, "#Lyrics", "#Songwriter", "#MusicMarketing", "#ArtistGrowth"],
      postingRecommendation: "youtube_short",
    },
    {
      conceptTitle: "Momentum post",
      hooks: [
        `This is how '${songTitle}' moves when people actually feel it.`,
        `Build the post like a wave, then let '${songTitle}' crash in.`,
        `A fast montage is the easiest way to make '${songTitle}' impossible to scroll past.`,
      ],
      shotList: [
        "Lead with a quick montage of best supporting assets.",
        "Drop into artist performance, reaction, or behind-the-scenes moment.",
        "Flash release title, cover art, and strongest visual motif.",
        "Finish with social proof or direct stream CTA.",
      ],
      captions: {
        mysterious: `The world around '${songTitle}' is only getting louder from here.`,
        emotional: `Every save, replay, and message around '${songTitle}' means more than you know.`,
        "high-energy": `New drop. New era. '${songTitle}' is built to move fast and hit hard.`,
      },
      hashtags: [`#${baseTag}`, "#TikTokMusic", "#IndieArtist", "#ReleaseCampaign", "#MusicContent"],
      postingRecommendation: "tiktok",
    },
  ];
};

export const generateSongContent = ({
  songId,
  songTitle,
}: SongGenerationInput): GeneratedContent[] => {
  const now = new Date().toISOString();

  return createConceptBlueprints({ songId, songTitle }).map((concept, index) => ({
    id: randomUUID(),
    songId,
    conceptNumber: index + 1,
    conceptTitle: concept.conceptTitle,
    hook: concept.hooks[0],
    hooks: concept.hooks,
    shotIdea: concept.shotList[0],
    shotList: concept.shotList,
    captions: [
      { tone: "mysterious", text: concept.captions.mysterious },
      { tone: "emotional", text: concept.captions.emotional },
      { tone: "high-energy", text: concept.captions["high-energy"] },
    ],
    hashtags: concept.hashtags,
    postingRecommendation: concept.postingRecommendation,
    createdAt: now,
  }));
};
