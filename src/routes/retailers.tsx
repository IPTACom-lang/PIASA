import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Search, MapPin, ShieldCheck, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/retailers")({
  head: () => ({
    meta: [
      { title: "Verified Retailers Directory — PIASA" },
      { name: "description", content: "Search PIASA's directory of independently verified retailers across South Africa by name, province and industry." },
      { property: "og:title", content: "Verified Retailers Directory" },
      { property: "og:description", content: "PIASA-certified retailers trading with integrity." },
    ],
  }),
  component: Retailers,
});

const data = [
  { name: "Standard Retail Co.", province: "Gauteng", industry: "Grocery", since: 2024 },
  { name: "Cape Foods Market", province: "Western Cape", industry: "Grocery", since: 2023 },
  { name: "Veritex Pharma Stores", province: "KwaZulu-Natal", industry: "Pharmacy", since: 2025 },
  { name: "Highveld Hardware", province: "Gauteng", industry: "Hardware", since: 2024 },
  { name: "Ubuntu General Dealer", province: "Limpopo", industry: "Grocery", since: 2025 },
  { name: "Coastline Cosmetics", province: "Eastern Cape", industry: "Cosmetics", since: 2024 },
  { name: "Karoo Agri Supplies", province: "Northern Cape", industry: "Agriculture", since: 2023 },
  { name: "Vaal Electronics", province: "Free State", industry: "Electronics", since: 2025 },
];

const provinces = ["All provinces", "Gauteng", "Western Cape", "KwaZulu-Natal", "Eastern Cape", "Limpopo", "Mpumalanga", "Northern Cape", "Free State", "North West"];
const industries = ["All industries", "Grocery", "Pharmacy", "Hardware", "Cosmetics", "Agriculture", "Electronics"];

function Retailers() {
  const [q, setQ] = useState("");
  const [prov, setProv] = useState(provinces[0]);
  const [ind, setInd] = useState(industries[0]);

  const filtered = data.filter((d) =>
    d.name.toLowerCase().includes(q.toLowerCase()) &&
    (prov === provinces[0] || d.province === prov) &&
    (ind === industries[0] || d.industry === ind),
  );

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Verified Retailers"
        title="Trade confidently with PIASA-certified retailers."
        description="Search our directory of independently audited and certified retailers across South Africa."
      />

      <section className="container-x py-16">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm md:p-6">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="md:col-span-6 relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by business name" className="w-full rounded-xl border border-border bg-muted/40 py-3 pl-10 pr-3 text-sm outline-none focus:border-gold focus:bg-white" />
            </div>
            <select value={prov} onChange={(e) => setProv(e.target.value)} className="md:col-span-3 rounded-xl border border-border bg-muted/40 px-3 py-3 text-sm">
              {provinces.map((p) => <option key={p}>{p}</option>)}
            </select>
            <select value={ind} onChange={(e) => setInd(e.target.value)} className="md:col-span-3 rounded-xl border border-border bg-muted/40 px-3 py-3 text-sm">
              {industries.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <article key={d.name} className="group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
              <div className="flex items-start justify-between">
                <div className="inline-flex size-11 items-center justify-center rounded-xl bg-gold/15 text-navy">
                  <ShieldCheck className="size-5" />
                </div>
                <span className="rounded-full bg-success/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-success">Verified</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">{d.name}</h3>
              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="size-3.5 text-gold" /> {d.province} · {d.industry}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                <span>Verified since {d.since}</span>
                <a href="#" className="inline-flex items-center gap-1 font-semibold text-navy group-hover:text-gold">
                  View profile <ExternalLink className="size-3.5" />
                </a>
              </div>
            </article>
          ))}
          {filtered.length === 0 && (
            <div className="md:col-span-2 lg:col-span-3 rounded-2xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
              No retailers match your search.
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
