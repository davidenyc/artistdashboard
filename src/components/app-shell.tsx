import Link from "next/link";
import { logoutAction } from "@/app/actions";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/upload", label: "Upload" },
  { href: "/library", label: "Content Library" },
  { href: "/scheduler", label: "Scheduler" },
  { href: "/analytics", label: "Analytics" },
];

export const AppShell = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,117,78,0.18),_transparent_28%),linear-gradient(180deg,#f8f5ef_0%,#efe4d4_100%)] text-stone-900">
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
      <header className="rounded-[28px] border border-stone-900/10 bg-white/80 p-4 shadow-[0_20px_70px_rgba(34,24,16,0.08)] backdrop-blur sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-stone-500">
              6dsix Content Machine
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Local MVP for song-driven short-form marketing
            </h1>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded-full border border-stone-900/15 px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-900/40 hover:text-stone-950"
            >
              Log out
            </button>
          </form>
        </div>
        <nav className="mt-6 flex flex-wrap gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-stone-900/10 bg-stone-50 px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-900/30 hover:bg-stone-900 hover:text-stone-50"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="flex-1 py-6">{children}</main>
    </div>
  </div>
);
