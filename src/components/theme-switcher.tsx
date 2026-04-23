"use client";

import { useEffect, useState } from "react";

const themeOptions = [
  { id: "blush", label: "Blush", swatch: "linear-gradient(135deg, #b7a1f7 0%, #ffd1e2 100%)" },
  { id: "apricot", label: "Apricot", swatch: "linear-gradient(135deg, #f4c4a0 0%, #ffe1d1 100%)" },
  { id: "seafoam", label: "Seafoam", swatch: "linear-gradient(135deg, #9fdccf 0%, #daf5ee 100%)" },
  { id: "sky", label: "Sky", swatch: "linear-gradient(135deg, #a8c7ff 0%, #dfeaff 100%)" },
] as const;

const storageKey = "artist-dashboard-theme";
type ThemeId = (typeof themeOptions)[number]["id"];

export const ThemeSwitcher = () => {
  const [selectedTheme, setSelectedTheme] = useState<ThemeId>("blush");

  useEffect(() => {
    const root = document.documentElement;

    if (selectedTheme === "blush") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", selectedTheme);
    }

    window.localStorage.setItem(storageKey, selectedTheme);
  }, [selectedTheme]);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="app-muted-text text-xs font-semibold uppercase tracking-[0.25em]">
        Color
      </span>
      {themeOptions.map((option) => {
        const isActive = selectedTheme === option.id;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setSelectedTheme(option.id)}
            className="app-secondary-button flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em]"
            aria-pressed={isActive}
            aria-label={`Switch layout colors to ${option.label}`}
          >
            <span
              className="h-3 w-3 rounded-full border border-white/80 shadow-sm"
              style={{ background: option.swatch }}
              aria-hidden="true"
            />
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
