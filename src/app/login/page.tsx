import { loginAction } from "@/app/actions";
import { env, hasSupabaseConfig } from "@/lib/env";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#1b130f_0%,#2d2119_45%,#e9dbc8_100%)] px-4 py-10 text-stone-950 sm:px-6">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-[32px] border border-white/10 bg-white/10 p-8 text-stone-50 shadow-[0_30px_80px_rgba(0,0,0,0.25)] backdrop-blur sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-stone-200/80">
            6dsix Content Machine
          </p>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Turn every song drop into a repeatable short-form campaign.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-stone-200/85 sm:text-lg">
            Upload a song, generate content variations, queue your posts, and track what hits.
            This MVP ships with local demo storage and a Supabase-ready schema so you can move fast
            now and harden the stack next.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              "3 concepts per song",
              "3 tones per concept",
              "Scheduler and analytics",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[24px] border border-white/15 bg-white/8 p-4 text-sm text-stone-100"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-stone-900/10 bg-white p-8 shadow-[0_30px_80px_rgba(34,24,16,0.16)] sm:p-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">
                Admin Login
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-stone-950">
                Open the workspace
              </h2>
            </div>
            <span className="rounded-full bg-stone-900 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-stone-50">
              {hasSupabaseConfig ? "Supabase Ready" : "Demo Mode"}
            </span>
          </div>

          <form action={loginAction} className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-700">Email</span>
              <input
                name="email"
                type="email"
                defaultValue={env.adminEmail}
                className="w-full rounded-2xl border border-stone-900/10 bg-stone-50 px-4 py-3 outline-none transition focus:border-stone-900/40 focus:bg-white"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-700">Password</span>
              <input
                name="password"
                type="password"
                defaultValue={env.adminPassword}
                className="w-full rounded-2xl border border-stone-900/10 bg-stone-50 px-4 py-3 outline-none transition focus:border-stone-900/40 focus:bg-white"
              />
            </label>
            {error === "invalid" ? (
              <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
                Invalid admin credentials. Update the values or set `ADMIN_EMAIL` and
                `ADMIN_PASSWORD`.
              </p>
            ) : null}
            <button
              type="submit"
              className="w-full rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-stone-50 transition hover:bg-stone-700"
            >
              Enter dashboard
            </button>
          </form>

          <div className="mt-8 rounded-[24px] border border-stone-900/10 bg-stone-50 p-5 text-sm leading-6 text-stone-600">
            <p className="font-medium text-stone-900">Local MVP defaults</p>
            <p className="mt-2">
              Credentials come from environment variables and fall back to the example values in
              `.env.example`. Add Supabase keys when you want to wire real auth, database, and
              storage.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
