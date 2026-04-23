export const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="app-badge inline-flex rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.2em]">
    {children}
  </span>
);
