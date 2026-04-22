import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/badge";
import { SectionCard } from "@/components/section-card";
import { generateContentIdeasAction } from "@/app/actions";
import { getSongDetail } from "@/lib/demo-store";
import { formatDateTime, titleCase } from "@/lib/format";

const recommendationLabels = {
  tiktok: "TikTok",
  instagram_reel: "IG Reels",
  youtube_short: "YouTube Shorts",
} as const;

export default async function SongDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ songId: string }>;
  searchParams: Promise<{ created?: string; generated?: string }>;
}) {
  const [{ songId }, query] = await Promise.all([params, searchParams]);
  const detail = await getSongDetail(songId);

  if (!detail) {
    notFound();
  }

  const hasGeneratedContent = detail.generatedContent.length > 0;

  return (
    <div className="space-y-6">
      {query.created === "1" ? (
        <div className="rounded-[24px] border border-emerald-900/10 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
          Song uploaded successfully. Your first batch of content ideas is ready below.
        </div>
      ) : null}
      {query.generated === "1" ? (
        <div className="rounded-[24px] border border-emerald-900/10 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
          Content ideas regenerated and saved to the database.
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[0.4fr_0.6fr]">
        <SectionCard
          title={detail.song.title}
          description={`Uploaded ${formatDateTime(detail.song.createdAt)}. Current status: ${detail.song.status}.`}
        >
          <div className="space-y-4">
            {detail.coverArt ? (
              <div className="overflow-hidden rounded-[24px] border border-stone-900/10 bg-stone-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={detail.coverArt.filePath}
                  alt={`${detail.song.title} cover art`}
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : null}
            <div className="rounded-[24px] border border-stone-900/10 bg-stone-50 p-4">
              <p className="text-sm font-medium text-stone-500">Release link</p>
              <a
                href={detail.song.releaseLink}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block break-all text-sm font-medium text-stone-900 underline underline-offset-4"
              >
                {detail.song.releaseLink}
              </a>
            </div>
            <div className="rounded-[24px] border border-stone-900/10 bg-stone-50 p-4">
              <p className="text-sm font-medium text-stone-500">Assets</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {detail.assets.map((asset) => (
                  <Badge key={asset.id}>{titleCase(asset.kind)}</Badge>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <form action={generateContentIdeasAction}>
                <input type="hidden" name="songId" value={detail.song.id} />
                <button
                  type="submit"
                  className="rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-stone-50 transition hover:bg-stone-700"
                >
                  {hasGeneratedContent ? "Regenerate Content Ideas" : "Generate Content Ideas"}
                </button>
              </form>
              <Link
                href="/library"
                className="rounded-full border border-stone-900/10 px-5 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-900 hover:text-stone-50"
              >
                Back to library
              </Link>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Content planning outputs"
          description="Three short-form concepts, hooks, captions, shot lists, hashtags, and a recommended posting surface for each."
        >
          <div className="space-y-4">
            {detail.generatedContent.map((concept) => (
              <article
                key={concept.id}
                className="rounded-[24px] border border-stone-900/10 bg-stone-50 p-5"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <Badge>Concept {concept.conceptNumber}</Badge>
                  <h3 className="text-lg font-semibold text-stone-950">{concept.conceptTitle}</h3>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-stone-700">
                    {recommendationLabels[concept.postingRecommendation]}
                  </span>
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-[20px] bg-white p-4">
                    <p className="text-sm font-medium text-stone-500">Hook lines</p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-stone-700">
                      {concept.hooks.map((hook) => (
                        <li key={hook}>- {hook}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[20px] bg-white p-4">
                    <p className="text-sm font-medium text-stone-500">Shot list</p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-stone-700">
                      {concept.shotList.map((shot) => (
                        <li key={shot}>- {shot}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 lg:grid-cols-3">
                  {concept.captions.map((caption) => (
                    <div key={caption.tone} className="rounded-[20px] bg-white p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                        {caption.tone}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-stone-700">{caption.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {concept.hashtags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-stone-900/10 bg-white px-3 py-1 text-xs font-medium text-stone-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
            {!hasGeneratedContent ? (
              <div className="rounded-[24px] border border-dashed border-stone-900/15 bg-stone-50 p-8 text-sm text-stone-600">
                No content ideas have been generated for this song yet.
              </div>
            ) : null}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
