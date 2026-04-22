export const StatCard = ({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) => (
  <article className="rounded-[24px] border border-stone-900/10 bg-white/85 p-5 shadow-[0_20px_60px_rgba(34,24,16,0.06)]">
    <p className="text-sm text-stone-500">{label}</p>
    <p className="mt-3 text-3xl font-semibold tracking-tight text-stone-950">{value}</p>
    <p className="mt-2 text-sm leading-6 text-stone-600">{detail}</p>
  </article>
);
