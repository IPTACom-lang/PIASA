import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Search, Factory, ShieldCheck, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/suppliers")({
  head: () => ({
    meta: [
      { title: "Verified Suppliers Directory — PIASA" },
      { name: "description", content: "Browse PIASA's directory of independently verified suppliers, distributors and importers across South Africa." },
      { property: "og:title", content: "Verified Suppliers Directory" },
      { property: "og:description", content: "PIASA-certified suppliers across the supply chain." },
    ],
  }),
  component: Suppliers,
});

const data = [
  { name: "Highveld Foods (Pty) Ltd", category: "Food & Beverage", country: "South Africa" },
  { name: "Veritex Pharma", category: "Pharmaceuticals", country: "South Africa" },
  { name: "AgriPure SA", category: "Agriculture", country: "South Africa" },
  { name: "BlueOcean Imports", category: "FMCG", country: "Imported · ZA" },
  { name: "Sahara Cosmetics", category: "Cosmetics", country: "South Africa" },
  { name: "EcoClean Industrial", category: "Cleaning & Chemicals", country: "South Africa" },
  { name: "Mzansi Electronics", category: "Electronics", country: "South Africa" },
  { name: "Karoo Textiles", category: "Textile & Apparel", country: "South Africa" },
];
const categories = ["All categories", ...Array.from(new Set(data.map((d) => d.category)))];

function Suppliers() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(categories[0]);
  const [sort, setSort] = useState("name");

  let filtered = data.filter((d) =>
    d.name.toLowerCase().includes(q.toLowerCase()) &&
    (cat === categories[0] || d.category === cat),
  );
  if (sort === "name") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "category") filtered = [...filtered].sort((a, b) => a.category.localeCompare(b.category));

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Verified Suppliers"
        title="The supply chain you can trust."
        description="An advanced directory of vetted suppliers, distributors and importers — independently verified by PIASA."
      />

      <section className="container-x py-16">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm md:p-6">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="md:col-span-6 relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search suppliers" className="w-full rounded-xl border border-border bg-muted/40 py-3 pl-10 pr-3 text-sm outline-none focus:border-gold focus:bg-white" />
            </div>
            <select value={cat} onChange={(e) => setCat(e.target.value)} className="md:col-span-3 rounded-xl border border-border bg-muted/40 px-3 py-3 text-sm">
              {categories.map((p) => <option key={p}>{p}</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="md:col-span-3 rounded-xl border border-border bg-muted/40 px-3 py-3 text-sm">
              <option value="name">Sort: Name</option>
              <option value="category">Sort: Category</option>
            </select>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-6 py-4 text-left">Supplier</th>
                <th className="px-6 py-4 text-left">Category</th>
                <th className="px-6 py-4 text-left">Origin</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-right">Profile</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d.name} className="border-t border-border transition hover:bg-muted/30">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex size-9 items-center justify-center rounded-lg bg-navy text-gold">
                        <Factory className="size-4" />
                      </div>
                      <span className="font-medium text-navy">{d.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{d.category}</td>
                  <td className="px-6 py-4 text-muted-foreground">{d.country}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-success">
                      <ShieldCheck className="size-3" /> Verified
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <a href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold">
                      Open <ExternalLink className="size-3.5" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SiteLayout>
  );
}
