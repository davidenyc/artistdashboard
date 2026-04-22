import Link from "next/link";
import { Badge } from "@/components/badge";
import { SectionCard } from "@/components/section-card";
import { getLibraryView } from "@/lib/demo-store";
import { formatDateTime, titleCase } from "@/lib/format";

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string }>;
}) {
  const { created } = await searchParams;
  const library = await getLibraryView();

  return (
    <div className="space-y-6">
      {created === "1" ? (
        <div className="rounded-[24px] border border-emerald-900/10 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
          Song bundle uploaded and content generated. Review the concepts below and move your
          favorites into the scheduler.
        </div>
      ) : null}

      {library.map((entry) => (
        <SectionCard
          key={entry.song.id}
          title={entry.song.title}
          description={`Created ${formatDateTime(entry.song.createdAt)}. ${entry.generatedContent.length} generated concepts ready for publishing.`}
        >
          <div className="grid gap-6 xl:grid-cols-[0.38fr_0.62fr]">
            <div className="space-y-4">
              {entry.coverArt ? (
                <div className="overflow-hidden rounded-[24px] border border-stone-900/10 bg-stone-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={entry.coverArt.filePath}
                    alt={`${entry.song.title} cover art`}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ) : null}
              <div className="rounded-[24px] border border-stone-900/10 bg-stone-50 p-4">
                <p className="text-sm font-medium text-stone-500">Release link</p>
                <a
                  href={entry.song.releaseLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block break-all text-sm font-medium text-stone-900 underline underline-offset-4"
                >
                  {entry.song.releaseLink}
                </a>
              </div>
              <div className="rounded-[24px] border border-stone-900/10 bg-stone-50 p-4">
                <p className="text-sm font-medium text-stone-500">Asset inventory</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {entry.assets.map((asset) => (
                    <Badge key={asset.id}>{titleCase(asset.kind)}</Badge>
                  ))}
                </div>
                <Link
                  href={`/songs/${entry.song.id}`}
                  className="mt-4 inline-flex rounded-full border border-stone-900/10 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-900 hover:text-stone-50"
                >
                  Open song detail
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              {entry.generatedContent.map((concept) => (
                <article
                  key={concept.id}
                  className="rounded-[24px] border border-stone-900/10 bg-stone-50 p-5"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge>Concept {concept.conceptNumber}</Badge>
                    <h3 className="text-lg font-semibold text-stone-950">{concept.conceptTitle}</h3>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-stone-700">
                      {titleCase(concept.postingRecommendation)}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-medium text-stone-500">Hook</p>
                  <p className="mt-1 text-sm leading-6 text-stone-700">{concept.hook}</p>
                  <p className="mt-4 text-sm font-medium text-stone-500">Shot idea</p>
                  <p className="mt-1 text-sm leading-6 text-stone-700">{concept.shotIdea}</p>
                  <div className="mt-5 grid gap-3 lg:grid-cols-3">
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
            </div>
          </div>
        </SectionCard>
      ))}
    </div>
  );
}
