import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { BadgeCheck, Factory, ScanLine, FileSearch, AlertTriangle, Users, ShieldCheck, GraduationCap, Truck, Barcode, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — PIASA Verification, Audits & Brand Protection" },
      { name: "description", content: "PIASA services: retailer & supplier verification, product authentication, compliance audits, brand protection, training and traceability." },
      { property: "og:title", content: "PIASA Services" },
      { property: "og:description", content: "End-to-end product integrity programmes for SA businesses and consumers." },
    ],
  }),
  component: Services,
});

const services = [
  { icon: BadgeCheck, title: "Retailer Verification Programme", body: "Independent audit and certification for retailers — covering sourcing, storage, labelling and customer protection." },
  { icon: Factory, title: "Supplier Verification Programme", body: "Vetting of suppliers, distributors and importers across the supply chain with continuous monitoring." },
  { icon: ScanLine, title: "Product Authentication Services", body: "Barcode, QR and serialised batch verification for manufacturers and consumers." },
  { icon: FileSearch, title: "Compliance Audits", body: "Onsite and remote audits covering safety, labelling, expiry, origin and storage conditions." },
  { icon: AlertTriangle, title: "Consumer Complaint Investigations", body: "End-to-end investigation of consumer reports with regulator and SAPS liaison." },
  { icon: ShieldCheck, title: "Brand Protection Services", body: "Anti-counterfeit programmes, brand monitoring and enforcement support for manufacturers." },
  { icon: Users, title: "Consumer Awareness Campaigns", body: "National multi-language education and outreach on product safety and rights." },
  { icon: GraduationCap, title: "Training & Workshops", body: "Certified training for compliance officers, store managers and consumer advocates." },
  { icon: Truck, title: "Product Traceability Services", body: "End-to-end traceability from manufacturer to shelf with secure ledger records." },
  { icon: Barcode, title: "Barcode Verification Services", body: "GS1-aligned barcode and QR verification for any registered product." },
];

function Services() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Services"
        title="End-to-end programmes for product integrity."
        description="From individual product authentication to enterprise compliance audits — PIASA's services protect consumers and businesses across the supply chain."
      />

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-navy text-gold">
                <s.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-navy">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.body}</p>

              <details className="mt-5 group/d">
                <summary className="cursor-pointer text-sm font-semibold text-navy hover:text-gold">
                  Process & benefits
                </summary>
                <div className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <p><span className="font-semibold text-navy">Benefits:</span> consumer trust, regulatory alignment, brand protection, reduced risk.</p>
                  <p><span className="font-semibold text-navy">Process:</span> intake → assessment → audit → certification → continuous monitoring.</p>
                </div>
              </details>

              <Link to="/contact" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-gold">
                Enquire <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="container-x pb-24">
        <div className="rounded-3xl bg-navy p-10 text-white md:p-16">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 className="text-3xl font-bold md:text-4xl">Looking for a tailored programme?</h2>
              <p className="mt-3 text-white/70">PIASA designs verification and compliance programmes for retail groups, manufacturers and government bodies.</p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy">
                Speak to our team <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
