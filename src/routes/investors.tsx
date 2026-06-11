import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Download, TrendingUp, Handshake, Building2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/investors")({
  head: () => ({
    meta: [
      { title: "Investors & Partners — PIASA" },
      { name: "description", content: "Investment opportunities, partnership programmes and corporate sponsorship with the Product Integrity Association of South Africa." },
      { property: "og:title", content: "Invest in PIASA" },
      { property: "og:description", content: "Help build South Africa's national product trust infrastructure." },
    ],
  }),
  component: Investors,
});

function Investors() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Investors & Partners"
        title="Build South Africa's product trust infrastructure with us."
        description="PIASA is scaling national verification, compliance and consumer protection across retail, manufacturing and imports. Partner with us to shape the next decade of consumer trust."
      />

      <section className="container-x grid gap-6 py-20 md:grid-cols-3 md:py-28">
        {[
          { icon: TrendingUp, t: "Investment Opportunities", b: "Strategic capital for platform, technology and national rollout." },
          { icon: Handshake, t: "Strategic Alliances", b: "Joint programmes with regulators, retailers and manufacturers." },
          { icon: Building2, t: "Corporate Sponsorship", b: "High-visibility partnerships across PIASA's national consumer campaigns." },
        ].map((c) => (
          <div key={c.t} className="rounded-3xl border border-border bg-card p-8 shadow-sm transition hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
            <div className="inline-flex size-12 items-center justify-center rounded-xl bg-navy text-gold">
              <c.icon className="size-5" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-navy">{c.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{c.b}</p>
          </div>
        ))}
      </section>

      <section className="bg-navy py-20 text-white md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow !text-gold"><span className="gold-rule" /> Documents</div>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Investor & partnership downloads</h2>
            <p className="mt-5 max-w-xl text-white/70">
              Request our investor pack, partnership brief and funding proposal. All documents are
              shared under NDA where commercially appropriate.
            </p>
          </div>
          <div className="lg:col-span-5 grid gap-3">
            {["Investor Pack 2026", "Partnership Brief", "Funding Proposal", "Manufacturer Programme"].map((d) => (
              <a key={d} href="#" className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm font-medium text-white transition hover:border-gold hover:bg-white/10">
                <span>{d}</span>
                <Download className="size-4 text-gold" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-24">
        <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-sm md:p-16">
          <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">Let's build the national standard, together.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Speak directly to the PIASA founder's office about investment, partnership and sponsorship opportunities.
          </p>
          <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-elegant">
            Contact the office <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
