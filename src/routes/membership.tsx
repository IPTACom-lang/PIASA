import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Check, X, ArrowRight, ShieldCheck, Building2, Factory, Store } from "lucide-react";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership — Become PIASA Verified" },
      { name: "description", content: "PIASA membership for retailers, suppliers, manufacturers and corporates. Online registration, certification and member dashboard." },
      { property: "og:title", content: "PIASA Membership" },
      { property: "og:description", content: "Join the national product integrity network." },
    ],
  }),
  component: Membership,
});

const tiers = [
  { icon: Store, name: "Retailer", price: "R 2,499", per: "per year", features: ["Store-level verification audit", "Digital trust seal", "Listing in retailer directory", "Member dashboard"], popular: false },
  { icon: Factory, name: "Supplier", price: "R 4,999", per: "per year", features: ["Supply-chain verification", "Quarterly compliance review", "Supplier directory profile", "Priority investigations support"], popular: true },
  { icon: Building2, name: "Manufacturer", price: "R 9,999", per: "per year", features: ["Product authentication & batch system", "Brand protection programme", "Recall coordination service", "Traceability dashboard"], popular: false },
  { icon: ShieldCheck, name: "Corporate", price: "Custom", per: "tailored", features: ["Enterprise audit programmes", "Dedicated account team", "Custom integrations & API", "National rollout support"], popular: false },
];

const compare = [
  ["Verification certificate", true, true, true, true],
  ["Directory listing", true, true, true, true],
  ["Member dashboard", true, true, true, true],
  ["Product authentication", false, true, true, true],
  ["Compliance audits", "Annual", "Quarterly", "Quarterly", "Custom"],
  ["Brand protection", false, false, true, true],
  ["API & integrations", false, false, "Add-on", true],
  ["Dedicated account team", false, false, false, true],
] as const;

function Membership() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Membership"
        title="Join the national product integrity network."
        description="Independent verification, certification and brand protection for businesses that trade with integrity."
      />

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {tiers.map((t) => (
            <div key={t.name} className={`relative flex flex-col rounded-3xl border bg-card p-8 transition hover:-translate-y-1 hover:shadow-elegant ${t.popular ? "border-gold shadow-elegant" : "border-border"}`}>
              {t.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-navy">Most popular</span>}
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-navy text-gold">
                <t.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-navy">{t.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold text-navy">{t.price}</span>
                <span className="text-sm text-muted-foreground">/ {t.per}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-2 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2"><Check className="mt-0.5 size-4 text-gold" />{f}</li>
                ))}
              </ul>
              <Link to="/contact" className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${t.popular ? "bg-navy text-white" : "border border-border text-navy hover:border-gold"}`}>
                Join now <ArrowRight className="size-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/40 py-20 md:py-28">
        <div className="container-x">
          <div className="eyebrow"><span className="gold-rule" /> Compare plans</div>
          <h2 className="mt-3 text-4xl font-bold text-navy md:text-5xl">All membership benefits at a glance.</h2>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Feature</th>
                  {tiers.map((t) => <th key={t.name} className="px-6 py-4 text-left">{t.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {compare.map((row) => (
                  <tr key={row[0] as string} className="border-t border-border">
                    <td className="px-6 py-4 font-medium text-navy">{row[0]}</td>
                    {row.slice(1).map((v, i) => (
                      <td key={i} className="px-6 py-4 text-muted-foreground">
                        {v === true ? <Check className="size-4 text-success" /> : v === false ? <X className="size-4 text-muted-foreground/60" /> : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
