import Link from "next/link";
import { logoutAction } from "@/app/actions";
import { ThemeSwitcher } from "@/components/theme-switcher";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/upload", label: "Upload" },
  { href: "/library", label: "Content Library" },
  { href: "/scheduler", label: "Scheduler" },
  { href: "/analytics", label: "Analytics" },
];

export const AppShell = ({ children }: { children: React.ReactNode }) => (
  <div className="app-shell-bg min-h-screen text-[var(--foreground)]">
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
      <header className="app-card rounded-[28px] p-4 backdrop-blur sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="app-muted-text text-xs font-semibold uppercase tracking-[0.35em]">
              6dsix Content Machine
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Local MVP for song-driven short-form marketing
            </h1>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <ThemeSwitcher />
            <form action={logoutAction}>
              <button
                type="submit"
                className="app-secondary-button rounded-full px-4 py-2 text-sm font-medium transition"
              >
                Log out
              </button>
            </form>
          </div>
        </div>
        <nav className="mt-6 flex flex-wrap gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="app-secondary-button rounded-full px-4 py-2 text-sm font-medium transition"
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
