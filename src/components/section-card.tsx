export const SectionCard = ({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) => (
  <section className="app-card rounded-[28px] p-5 sm:p-6">
    <div className="mb-5">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {description ? (
        <p className="app-muted-text mt-2 max-w-2xl text-sm leading-6">{description}</p>
      ) : null}
    </div>
    {children}
  </section>
);
