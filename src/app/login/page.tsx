import { loginAction } from "@/app/actions";
import { env, hasSupabaseConfig } from "@/lib/env";
import { redirect } from "next/navigation";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (env.demoMode) {
    redirect("/dashboard");
  }

  const { error } = await searchParams;

  return (
    <main className="app-shell-bg min-h-screen px-4 py-10 text-[var(--foreground)] sm:px-6">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-[32px] border border-[var(--border-soft)] bg-white/50 p-8 text-[var(--foreground)] shadow-[0_30px_80px_rgba(191,173,228,0.25)] backdrop-blur sm:p-10">
          <p className="app-muted-text text-xs font-semibold uppercase tracking-[0.4em]">
            6dsix Content Machine
          </p>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Turn every song drop into a repeatable short-form campaign.
          </h1>
          <p className="app-muted-text mt-6 max-w-xl text-base leading-7 sm:text-lg">
            Upload a song, generate content variations, queue your posts, and track what hits.
            This MVP is wired for Supabase Auth, database persistence, and storage while keeping the
            original product flow lightweight and maintainable.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              "3 concepts per song",
              "3 tones per concept",
              "Scheduler and analytics",
            ].map((item) => (
              <div
                key={item}
                className="app-soft-surface rounded-[24px] p-4 text-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="app-card rounded-[32px] p-8 sm:p-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="app-muted-text text-sm font-medium uppercase tracking-[0.2em]">
                Admin Login
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                Open the workspace
              </h2>
            </div>
            <span className="app-badge rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.2em]">
              {hasSupabaseConfig ? "Supabase Ready" : "Setup Needed"}
            </span>
          </div>

          <form action={loginAction} className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Email</span>
              <input
                name="email"
                type="email"
                defaultValue={env.adminEmail}
                className="app-input w-full rounded-2xl px-4 py-3 transition"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Password</span>
              <input
                name="password"
                type="password"
                className="app-input w-full rounded-2xl px-4 py-3 transition"
              />
            </label>
            {error === "invalid" ? (
              <p className="app-alert-error rounded-2xl px-4 py-3 text-sm">
                Invalid admin credentials. Sign in with the Supabase Auth user configured for
                `ADMIN_EMAIL`.
              </p>
            ) : null}
            <button
              type="submit"
              className="app-primary-button w-full rounded-full px-5 py-3 text-sm font-medium transition"
            >
              Enter dashboard
            </button>
          </form>

          <div className="app-soft-surface mt-8 rounded-[24px] p-5 text-sm leading-6">
            <p className="font-medium">Supabase single-admin flow</p>
            <p className="mt-2">
              Create one email/password user in Supabase Auth and set that email as `ADMIN_EMAIL`.
              The app admits only that user while keeping the existing login and logout flow.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
