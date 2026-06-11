import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Target, Compass, Sparkles, Users, ShieldCheck, MapPin, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About PIASA — Our Mission, Vision & Founder" },
      { name: "description", content: "Learn about the Product Integrity Association of South Africa: mission, vision, founder Joachim Moobi, and national impact goals." },
      { property: "og:title", content: "About PIASA" },
      { property: "og:description", content: "South Africa's independent product verification authority." },
    ],
  }),
  component: About,
});

function About() {
  const values = [
    { icon: ShieldCheck, t: "Integrity", b: "Independent, impartial verification — accountable to consumers first." },
    { icon: Target, t: "Precision", b: "Evidence-led audits and traceable data across every product checked." },
    { icon: Users, t: "Inclusion", b: "Protecting every consumer — from rural townships to national chains." },
    { icon: Sparkles, t: "Excellence", b: "International standards, locally enforced at scale." },
  ];
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About PIASA"
        title="South Africa's independent authority on product integrity."
        description="Established to combat counterfeit, unsafe and misrepresented products through verification, compliance, education and supply-chain integrity."
      />

      {/* Mission / Vision */}
      <section className="container-x grid gap-10 py-20 md:grid-cols-2 md:py-28">
        <Card icon={Target} title="Mission">
          To protect consumers and businesses by combating counterfeit, unsafe, expired, illegally
          imported and misrepresented products through verification, compliance, education,
          product traceability and supply-chain integrity.
        </Card>
        <Card icon={Compass} title="Vision">
          To become South Africa's leading authority in product verification, consumer protection,
          product traceability and supply-chain authenticity — trusted by manufacturers, regulators
          and every consumer.
        </Card>
      </section>

      {/* Founder */}
      <section className="bg-muted/40 py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-navy-deep shadow-elegant">
              <div className="absolute inset-0 hero-grid-bg opacity-90" />
              <div className="absolute inset-0 grid place-content-center">
                <div className="text-center">
                  <div className="mx-auto inline-flex size-28 items-center justify-center rounded-full border border-gold/40 bg-white/5 font-display text-4xl font-bold text-gold">JM</div>
                  <div className="mt-5 font-display text-2xl font-bold text-white">Joachim Moobi</div>
                  <div className="mt-1 text-sm uppercase tracking-[0.18em] text-gold">Founder · PIASA</div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="eyebrow"><span className="gold-rule" /> Founder Profile</div>
            <h2 className="mt-3 text-4xl font-bold text-navy md:text-5xl">A national vision for consumer trust.</h2>
            <p className="mt-5 text-muted-foreground">
              PIASA was founded by Joachim Moobi to address a critical gap in South Africa's
              consumer-protection landscape: independent, technology-led verification of products
              entering homes, schools and workplaces every day.
            </p>
            <p className="mt-4 text-muted-foreground">
              Under his leadership, PIASA is building a national verification platform that
              empowers consumers, certifies trustworthy businesses and equips regulators with
              evidence to act against counterfeit and unsafe goods.
            </p>
            <div className="mt-7 flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="size-4 text-gold" /> Midrand, Gauteng · South Africa
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-x py-20 md:py-28">
        <div className="eyebrow"><span className="gold-rule" /> Core Values</div>
        <h2 className="mt-3 max-w-3xl text-4xl font-bold text-navy md:text-5xl">Principles that shape every verification.</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.t} className="rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-navy text-gold">
                <v.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Strategic objectives */}
      <section className="bg-navy py-20 text-white md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="eyebrow !text-gold"><span className="gold-rule" /> Strategic Objectives</div>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">A national roadmap for product integrity.</h2>
            <p className="mt-5 max-w-md text-white/70">
              From founding city to national expansion — our 5-year plan covers verification,
              certification, public education and regulatory partnership.
            </p>
            <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy">
              Partner with PIASA <ArrowRight className="size-4" />
            </Link>
          </div>
          <ul className="lg:col-span-7 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
            {[
              "Build the national consumer barcode verification platform.",
              "Certify 10,000+ retailers and 2,500+ suppliers nationally by 2030.",
              "Operate a 24/7 counterfeit reporting and investigations desk.",
              "Deliver consumer education in all 11 official languages.",
              "Partner with manufacturers for end-to-end product traceability.",
              "Expand into SADC region through accredited verification hubs.",
            ].map((s, i) => (
              <li key={s} className="flex gap-5 bg-navy-deep p-6">
                <span className="font-display text-3xl font-bold text-gold">0{i + 1}</span>
                <span className="text-white/85">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}

function Card({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-10 shadow-sm">
      <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-gold/15 text-navy">
        <Icon className="size-6" />
      </div>
      <h2 className="mt-6 font-display text-3xl font-bold text-navy">{title}</h2>
      <p className="mt-4 text-muted-foreground">{children}</p>
    </div>
  );
}
