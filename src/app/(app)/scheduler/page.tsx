import { SectionCard } from "@/components/section-card";
import { schedulePostAction } from "@/app/actions";
import { getSchedulerView } from "@/lib/demo-store";
import { formatDateTime, titleCase } from "@/lib/format";

export default async function SchedulerPage({
  searchParams,
}: {
  searchParams: Promise<{ scheduled?: string; error?: string }>;
}) {
  const { scheduled, error } = await searchParams;
  const scheduler = await getSchedulerView();

  return (
    <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
      <SectionCard
        title="Plan a post"
        description="Pick a generated content concept, select the channel, and lock in a publish time."
      >
        {scheduled === "1" ? (
          <div className="mb-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            Scheduled post created successfully.
          </div>
        ) : null}
        {error === "missing" ? (
          <div className="mb-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
            Choose a concept, platform, and date/time before saving the post.
          </div>
        ) : null}

        <form action={schedulePostAction} className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">Generated concept</span>
            <select
              name="generatedContentId"
              required
              className="w-full rounded-2xl border border-stone-900/10 bg-stone-50 px-4 py-3 outline-none transition focus:border-stone-900/40 focus:bg-white"
            >
              <option value="">Select a concept</option>
              {scheduler.generatedContent.map((concept) => (
                <option key={concept.id} value={concept.id}>
                  {scheduler.songs.find((song) => song.id === concept.songId)?.title ?? "Untitled"} -{" "}
                  {concept.conceptTitle}
                </option>
              ))}
            </select>
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-700">Platform</span>
              <select
                name="platform"
                required
                className="w-full rounded-2xl border border-stone-900/10 bg-stone-50 px-4 py-3 outline-none transition focus:border-stone-900/40 focus:bg-white"
              >
                <option value="">Select platform</option>
                <option value="instagram_reel">Instagram Reel</option>
                <option value="tiktok">TikTok</option>
                <option value="youtube_short">YouTube Short</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-700">Publish date and time</span>
              <input
                name="scheduledFor"
                type="datetime-local"
                required
                className="w-full rounded-2xl border border-stone-900/10 bg-stone-50 px-4 py-3 outline-none transition focus:border-stone-900/40 focus:bg-white"
              />
            </label>
          </div>

          <button
            type="submit"
            className="rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-stone-50 transition hover:bg-stone-700"
          >
            Save planned post
          </button>
        </form>
      </SectionCard>

      <SectionCard
        title="Scheduled calendar"
        description="Current plan across Instagram Reels, TikTok, and YouTube Shorts."
      >
        <div className="space-y-4">
          {scheduler.scheduledPosts
            .sort((a, b) => a.scheduledFor.localeCompare(b.scheduledFor))
            .map((post) => (
              <article
                key={post.id}
                className="rounded-[24px] border border-stone-900/10 bg-stone-50 p-5"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-medium text-stone-500">
                      {post.song?.title ?? "Untitled"}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-stone-950">
                      {post.content?.conceptTitle ?? "Generated concept"}
                    </h3>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-stone-700">
                    {post.status}
                  </span>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Platform</p>
                    <p className="mt-2 text-sm text-stone-700">{titleCase(post.platform)}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Scheduled</p>
                    <p className="mt-2 text-sm text-stone-700">{formatDateTime(post.scheduledFor)}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
                      Result snapshot
                    </p>
                    <p className="mt-2 text-sm text-stone-700">
                      {post.result ? `${post.result.views.toLocaleString()} views` : "Awaiting results"}
                    </p>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </SectionCard>
    </div>
  );
}
