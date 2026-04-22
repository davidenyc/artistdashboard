import { SectionCard } from "@/components/section-card";
import { StatCard } from "@/components/stat-card";
import { getAnalyticsView, getDashboardMetrics } from "@/lib/demo-store";
import { formatCompactNumber, formatPercent } from "@/lib/format";

export default async function AnalyticsPage() {
  const [analytics, metrics] = await Promise.all([getAnalyticsView(), getDashboardMetrics()]);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Reach"
          value={formatCompactNumber(metrics.totalViews)}
          detail="Placeholder rollup across post results rows."
        />
        <StatCard
          label="Average CTR"
          value={formatPercent(metrics.avgCtr)}
          detail="Schema field for downstream traffic performance."
        />
        <StatCard
          label="Posted content"
          value={String(metrics.postedItems)}
          detail="Scheduled entries that have moved into the posted state."
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
        <SectionCard
          title="Metrics schema"
          description="These are the placeholder metrics tracked in v1 so the data model is ready for real integrations later."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {analytics.metricsSchema.map((metric) => (
              <article
                key={metric.name}
                className="rounded-[22px] border border-stone-900/10 bg-stone-50 p-4"
              >
                <p className="text-sm font-semibold text-stone-900">{metric.name}</p>
                <p className="mt-2 text-sm leading-6 text-stone-600">{metric.description}</p>
              </article>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Recent results"
          description="Sample rows that mirror the `post_results` table and can later be filled from real platform sync jobs."
        >
          <div className="overflow-hidden rounded-[24px] border border-stone-900/10">
            <table className="min-w-full divide-y divide-stone-900/10 bg-white text-left text-sm">
              <thead className="bg-stone-50 text-stone-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Song</th>
                  <th className="px-4 py-3 font-medium">Concept</th>
                  <th className="px-4 py-3 font-medium">Views</th>
                  <th className="px-4 py-3 font-medium">CTR</th>
                  <th className="px-4 py-3 font-medium">Watch time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-900/10">
                {analytics.results.map((row) => (
                  <tr key={row.result.id}>
                    <td className="px-4 py-3 text-stone-700">{row.song?.title ?? "Untitled"}</td>
                    <td className="px-4 py-3 text-stone-700">
                      {row.content?.conceptTitle ?? "Unknown"}
                    </td>
                    <td className="px-4 py-3 text-stone-700">
                      {row.result.views.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-stone-700">
                      {formatPercent(row.result.clickThroughRate)}
                    </td>
                    <td className="px-4 py-3 text-stone-700">
                      {row.result.watchTimeSeconds}s
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
