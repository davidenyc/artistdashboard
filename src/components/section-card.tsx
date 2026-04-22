export const SectionCard = ({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) => (
  <section className="rounded-[28px] border border-stone-900/10 bg-white/85 p-5 shadow-[0_20px_60px_rgba(34,24,16,0.06)] sm:p-6">
    <div className="mb-5">
      <h2 className="text-xl font-semibold tracking-tight text-stone-950">{title}</h2>
      {description ? (
        <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">{description}</p>
      ) : null}
    </div>
    {children}
  </section>
);
