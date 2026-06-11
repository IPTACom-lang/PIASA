import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Calendar, MapPin, GraduationCap, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/training")({
  head: () => ({
    meta: [
      { title: "Training & Events — PIASA" },
      { name: "description", content: "PIASA training calendar, workshops and certification programmes for compliance officers and consumer advocates." },
      { property: "og:title", content: "PIASA Training & Events" },
      { property: "og:description", content: "Workshops, certification and online learning." },
    ],
  }),
  component: Training,
});

const events = [
  { tag: "Workshop", title: "Product verification for store managers", date: "18 Jun 2026", city: "Midrand", mode: "In-person" },
  { tag: "Certification", title: "PIASA Certified Compliance Officer (Level 1)", date: "02 Jul 2026", city: "Online", mode: "Live virtual" },
  { tag: "Webinar", title: "Reading barcodes & spotting counterfeits", date: "15 Jul 2026", city: "Online", mode: "Free" },
  { tag: "Conference", title: "National Product Integrity Summit 2026", date: "12 Aug 2026", city: "Sandton", mode: "Hybrid" },
];

function Training() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Training & Events"
        title="Build a national workforce that protects consumers."
        description="Certified training programmes, workshops and events for compliance professionals, retailers, manufacturers and consumer advocates."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-5 md:grid-cols-2">
          {events.map((e) => (
            <article key={e.title} className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-gold/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-navy">{e.tag}</span>
                <div className="inline-flex size-10 items-center justify-center rounded-lg bg-navy text-gold">
                  <GraduationCap className="size-5" />
                </div>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-navy">{e.title}</h3>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><Calendar className="size-3.5 text-gold" /> {e.date}</span>
                <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-gold" /> {e.city}</span>
                <span>· {e.mode}</span>
              </div>
              <button className="mt-6 self-start inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-navy hover:border-gold">
                Register <ArrowRight className="size-4" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
