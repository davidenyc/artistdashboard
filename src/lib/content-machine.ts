import { randomUUID } from "node:crypto";
import type { GeneratedContent } from "@/lib/types";

const normalizeTag = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join("");

export const generateSongContent = (songId: string, songTitle: string): GeneratedContent[] => {
  const titleTag = normalizeTag(songTitle) || "NewRelease";
  const now = new Date().toISOString();

  const concepts = [
    {
      conceptTitle: "Cinematic opener",
      hook: `Open with the first five seconds of '${songTitle}' over your strongest visual and end on the release link.`,
      shotIdea: "Lead with the cover art, punch in to artist footage, and land on a CTA frame.",
      captions: {
        mysterious: `There is something hidden inside '${songTitle}'. Press play and find it for yourself.`,
        emotional: `'${songTitle}' came from a very real place for me. I hope it meets you there too.`,
        "high-energy": `'${songTitle}' is officially out and it hits from the first frame. Run it up.`,
      },
    },
    {
      conceptTitle: "Lyric spotlight",
      hook: "Turn the sharpest lyric into a text-driven short that drops into the chorus.",
      shotIdea: "Use a single hero visual with animated lyric text and a fast cut to the beat switch.",
      captions: {
        mysterious: `One line from '${songTitle}' says more than a full conversation.`,
        emotional: `This lyric from '${songTitle}' still gets me every time.`,
        "high-energy": `This is the line everyone is going to scream back from '${songTitle}'.`,
      },
    },
    {
      conceptTitle: "Momentum post",
      hook: "Make it feel like a movement by stacking reactions, visuals, and a clean CTA.",
      shotIdea: "Use your best performance clip, quick asset montage, and end with a release swipe-up prompt.",
      captions: {
        mysterious: `The world around '${songTitle}' is just getting started.`,
        emotional: `Thank you for every stream, save, and message around '${songTitle}'.`,
        "high-energy": `New era, new drop, new reason to loop '${songTitle}' all day.`,
      },
    },
  ];

  return concepts.map((concept, index) => ({
    id: randomUUID(),
    songId,
    conceptNumber: index + 1,
    conceptTitle: concept.conceptTitle,
    hook: concept.hook,
    shotIdea: concept.shotIdea,
    captions: [
      { tone: "mysterious", text: concept.captions.mysterious },
      { tone: "emotional", text: concept.captions.emotional },
      { tone: "high-energy", text: concept.captions["high-energy"] },
    ],
    hashtags: [
      `#${titleTag}`,
      "#NewMusic",
      "#ArtistMarketing",
      "#ContentMachine",
      "#ReleaseCampaign",
    ],
    createdAt: now,
  }));
};
