export const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex rounded-full bg-stone-900 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-stone-50">
    {children}
  </span>
);
