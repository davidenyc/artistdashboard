export const StatCard = ({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) => (
  <article className="app-card rounded-[24px] p-5">
    <p className="app-muted-text text-sm">{label}</p>
    <p className="mt-3 text-3xl font-semibold tracking-tight">{value}</p>
    <p className="app-muted-text mt-2 text-sm leading-6">{detail}</p>
  </article>
);
