import Link from "next/link";
import { SectionCard } from "@/components/section-card";
import { StatCard } from "@/components/stat-card";
import { getDashboardMetrics, getLibraryView, getSchedulerView } from "@/lib/demo-store";
import { formatCompactNumber, formatDateTime } from "@/lib/format";

export default async function DashboardPage() {
  const [metrics, library, scheduler] = await Promise.all([
    getDashboardMetrics(),
    getLibraryView(),
    getSchedulerView(),
  ]);

  const upcomingPosts = scheduler.scheduledPosts
    .filter((item) => item.status !== "posted")
    .sort((a, b) => a.scheduledFor.localeCompare(b.scheduledFor))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Songs in machine"
          value={String(metrics.totalSongs)}
          detail="Songs already uploaded and ready for content creation or scheduling."
        />
        <StatCard
          label="Generated variants"
          value={String(metrics.generatedVariants)}
          detail="Short-form concept bundles available in the content library right now."
        />
        <StatCard
          label="Total views"
          value={formatCompactNumber(metrics.totalViews)}
          detail="Aggregate placeholder performance from posted content samples."
        />
        <StatCard
          label="Scheduled posts"
          value={String(metrics.scheduledPosts)}
          detail={`Posted items: ${metrics.postedItems}. Average CTR: ${metrics.avgCtr.toFixed(1)}%.`}
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          title="Campaign snapshot"
          description="A quick read on which songs have assets, generated concepts, and ready-to-go scheduler entries."
        >
          <div className="space-y-4">
            {library.map((entry) => (
              <article
                key={entry.song.id}
                className="flex flex-col gap-4 rounded-[24px] border border-stone-900/10 bg-stone-50 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold text-stone-950">{entry.song.title}</h3>
                  <p className="mt-1 text-sm text-stone-600">
                    {entry.assets.length} assets, {entry.generatedContent.length} generated
                    concepts, {entry.scheduledPosts.length} scheduled posts
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/songs/${entry.song.id}`}
                    className="rounded-full border border-stone-900/10 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-900 hover:text-stone-50"
                  >
                    View song
                  </Link>
                  <Link
                    href="/library"
                    className="rounded-full border border-stone-900/10 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-900 hover:text-stone-50"
                  >
                    View content
                  </Link>
                  <Link
                    href="/scheduler"
                    className="rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-stone-50 transition hover:bg-stone-700"
                  >
                    Schedule
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Next actions"
          description="The smallest useful moves to keep the release calendar active."
        >
          <div className="space-y-4">
            <Link
              href="/upload"
              className="block rounded-[24px] bg-stone-900 px-5 py-5 text-stone-50 transition hover:bg-stone-700"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-stone-300">Start</p>
              <p className="mt-2 text-lg font-semibold">Upload a new song bundle</p>
            </Link>
            {upcomingPosts.map((post) => (
              <article
                key={post.id}
                className="rounded-[24px] border border-stone-900/10 bg-stone-50 p-4"
              >
                <p className="text-sm font-medium text-stone-500">
                  {post.song?.title ?? "Untitled song"}
                </p>
                <p className="mt-2 text-base font-semibold text-stone-950">
                  {post.content?.conceptTitle ?? "Concept"} on{" "}
                  {post.platform.replace("_", " ")}
                </p>
                <p className="mt-2 text-sm text-stone-600">{formatDateTime(post.scheduledFor)}</p>
              </article>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
