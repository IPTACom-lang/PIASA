import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { AlertTriangle, Newspaper, BookOpen, Search, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News, Alerts & Resources — PIASA" },
      { name: "description", content: "Consumer alerts, counterfeit warnings, product recalls and educational resources from PIASA." },
      { property: "og:title", content: "PIASA News & Resources" },
      { property: "og:description", content: "Stay informed on product safety and recalls." },
    ],
  }),
  component: News,
});

const posts = [
  { tag: "Alert", icon: AlertTriangle, title: "Recall: counterfeit cooking oil detected in Gauteng townships", excerpt: "PIASA inspectors identified mis-labelled cooking oil being sold in informal markets — consumers urged to check batch numbers.", date: "08 Jun 2026" },
  { tag: "Industry", icon: Newspaper, title: "PIASA partners with SARS Customs on cross-border inspection pilot", excerpt: "A new joint pilot at the Beitbridge border post will screen imported FMCG for compliance and authenticity.", date: "02 Jun 2026" },
  { tag: "Education", icon: BookOpen, title: "How to read a barcode: a consumer's 2-minute guide", excerpt: "What those 13 digits actually tell you about a product — and how PIASA verifies each one.", date: "27 May 2026" },
  { tag: "Recall", icon: AlertTriangle, title: "Pharma recall: select batches of generic pain reliever withdrawn", excerpt: "Manufacturer Veritex Pharma announced a voluntary recall of three batches — full details inside.", date: "21 May 2026" },
  { tag: "Alert", icon: AlertTriangle, title: "Food safety alert: expired infant formula reported at retailer", excerpt: "Consumers reported expired stock on shelves; PIASA opened a compliance investigation.", date: "12 May 2026" },
  { tag: "Industry", icon: Newspaper, title: "Manufacturer programme onboards 50 new partners in Q2", excerpt: "Growth in verified manufacturer membership accelerates national traceability rollout.", date: "04 May 2026" },
];

function News() {
  const [q, setQ] = useState("");
  const filtered = posts.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <SiteLayout>
      <PageHero
        eyebrow="News & Resources"
        title="Consumer alerts, recalls and education."
        description="Real-time alerts from the PIASA investigations desk plus a searchable library of consumer-protection resources."
      />

      <section className="container-x py-16 md:py-24">
        <div className="relative max-w-xl">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles, alerts and recalls" className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-3 text-sm outline-none focus:border-gold" />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article key={p.title} className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${p.tag === "Alert" || p.tag === "Recall" ? "bg-danger/15 text-danger" : "bg-gold/15 text-navy"}`}>{p.tag}</span>
                <p.icon className={`size-5 ${p.tag === "Alert" || p.tag === "Recall" ? "text-danger" : "text-gold"}`} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
                <span>{p.date}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-navy group-hover:text-gold">Read <ArrowRight className="size-3.5" /></span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
