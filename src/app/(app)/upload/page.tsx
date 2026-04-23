import { SectionCard } from "@/components/section-card";
import { uploadSongAction } from "@/app/actions";

export default async function UploadPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
      <SectionCard
        title="Upload song bundle"
        description="Drop in the audio, cover art, and supporting assets. The app will generate three post concepts, three caption tones per concept, and a hashtag pack."
      >
        <form action={uploadSongAction} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-700">Song title</span>
              <input
                name="title"
                required
                placeholder="Midnight Wire"
                className="w-full rounded-2xl border border-stone-900/10 bg-stone-50 px-4 py-3 outline-none transition focus:border-stone-900/40 focus:bg-white"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-700">Release link</span>
              <input
                name="releaseLink"
                type="url"
                required
                placeholder="https://open.spotify.com/..."
                className="w-full rounded-2xl border border-stone-900/10 bg-stone-50 px-4 py-3 outline-none transition focus:border-stone-900/40 focus:bg-white"
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-700">Audio file</span>
              <input
                name="audioFile"
                type="file"
                required
                accept="audio/*"
                className="w-full rounded-2xl border border-dashed border-stone-900/20 bg-stone-50 px-4 py-3 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-700">Cover art</span>
              <input
                name="coverArt"
                type="file"
                required
                accept="image/*"
                className="w-full rounded-2xl border border-dashed border-stone-900/20 bg-stone-50 px-4 py-3 text-sm"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Supporting assets (video or image)
            </span>
            <input
              name="assetFiles"
              type="file"
              multiple
              accept="image/*,video/*"
              className="w-full rounded-2xl border border-dashed border-stone-900/20 bg-stone-50 px-4 py-3 text-sm"
            />
          </label>

          {error === "missing" ? (
            <p className="app-alert-error rounded-2xl px-4 py-3 text-sm">
              Add a song title, release link, audio file, and cover art before generating content.
            </p>
          ) : null}

          <button
            type="submit"
            className="app-primary-button rounded-full px-5 py-3 text-sm font-medium transition"
          >
            Upload and generate content
          </button>
        </form>
      </SectionCard>

      <SectionCard
        title="What happens next"
        description="The v1 pipeline stays intentionally simple so the app is easy to maintain while persisting everything in Supabase."
      >
        <div className="space-y-4 text-sm leading-6 text-stone-600">
          {[
            "The upload action stores files in the configured Supabase Storage bucket.",
            "Each song automatically receives three short-form concept variations.",
            "Each concept includes three caption tones: mysterious, emotional, and high-energy.",
            "Hashtags are generated per song and surfaced in the content library.",
            "Scheduled posts appear immediately on the scheduler and dashboard.",
          ].map((item) => (
            <div key={item} className="app-soft-surface rounded-[22px] p-4">
              {item}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
