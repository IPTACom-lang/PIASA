import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import logoAsset from "@/assets/piasa-logo.png.asset.json";
import {
  ShieldCheck, ScanLine, BadgeCheck, AlertTriangle, FileSearch, Lock,
  ArrowRight, Building2, Factory, Users, Sparkles, ChevronRight,
  CheckCircle2, Globe2, Quote,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PIASA — Protecting Consumers. Verifying Authenticity." },
      { name: "description", content: "South Africa's independent product verification and consumer protection authority. Instantly verify products, suppliers and retailers." },
      { property: "og:title", content: "PIASA — Product Integrity Association of South Africa" },
      { property: "og:description", content: "Scan a product. Verify authenticity. Report counterfeits." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <TrustBar />
      <VerifySnippet />
      <ProcessSection />
      <ServicesGrid />
      <Impact />
      <Partners />
      <Testimonials />
      <NewsTeaser />
      <InvestorCTA />
    </SiteLayout>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="hero-grid-bg relative overflow-hidden text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div className="container-x relative grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 fade-up">
          <div className="eyebrow">
            <span className="gold-rule" /> Independent · National · Trusted
          </div>
          <h1 className="mt-5 text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            Protecting Consumers.{" "}
            <span className="bg-gradient-to-r from-gold-soft to-gold bg-clip-text text-transparent">
              Verifying Authenticity.
            </span>{" "}
            Building Trust.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            South Africa's independent product verification and consumer protection authority —
            combating counterfeit, unsafe, expired and misrepresented products through
            verification, compliance and supply-chain integrity.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/verify" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy shadow-gold transition hover:brightness-105">
              <ScanLine className="size-4" /> Scan Product
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link to="/membership" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10">
              <BadgeCheck className="size-4" /> Become Verified
            </Link>
            <Link to="/report" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 transition hover:border-gold hover:text-gold">
              <AlertTriangle className="size-4" /> Report a Product
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-white/55">
            <span className="flex items-center gap-2"><Lock className="size-3.5 text-gold" /> POPIA compliant</span>
            <span className="flex items-center gap-2"><ShieldCheck className="size-3.5 text-gold" /> Secure verification</span>
            <span className="flex items-center gap-2"><Globe2 className="size-3.5 text-gold" /> GS1-ready barcode lookup</span>
          </div>
        </div>

        {/* Hero device / verification card */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md float-y">
            <div aria-hidden className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-gold/20 via-transparent to-transparent blur-2xl" />
            <div className="relative glass-dark rounded-3xl p-6 shadow-elegant">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-gold">
                  <img src={logoAsset.url} alt="" className="h-7 w-7 object-contain" />
                  PIASA · Live Verification
                </div>
                <span className="rounded-full bg-success/15 px-2.5 py-1 text-[10px] font-semibold text-success">VERIFIED</span>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-navy-deep/60 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-white/50">Product</div>
                    <div className="mt-1 font-display text-lg font-bold text-white">Pure Spring Water 1L</div>
                  </div>
                  <ShieldCheck className="size-8 text-gold" />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                  <Field label="Batch" value="B-204-AZ" />
                  <Field label="Origin" value="South Africa" />
                  <Field label="Production" value="12 Mar 2026" />
                  <Field label="Expiry" value="11 Mar 2028" />
                  <Field label="Manufacturer" value="Highveld Foods" />
                  <Field label="Status" value="Safe for use" valueClass="text-success" />
                </div>

                <div className="mt-5 rounded-lg border border-gold/30 bg-gold/5 px-3 py-2 text-[11px] text-gold">
                  Authenticity confirmed · Ref #PIASA-9F2-7XK
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 text-[11px] text-white/55">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/4 bg-gradient-to-r from-gold to-gold-soft" />
                </div>
                <span>Trust score 94/100</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, valueClass = "text-white" }: { label: string; value: string; valueClass?: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-white/45">{label}</div>
      <div className={`mt-0.5 font-medium ${valueClass}`}>{value}</div>
    </div>
  );
}

/* ---------- Trust bar ---------- */
function TrustBar() {
  const items = ["DTIC Aligned", "POPIA Compliant", "GS1-Ready", "ISO Principles", "SAPS Liaison", "Consumer Council"];
  return (
    <section className="border-y border-border bg-muted/60">
      <div className="container-x flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Working alongside
        </span>
        <div className="flex flex-1 flex-wrap items-center justify-end gap-x-8 gap-y-3 text-sm font-display font-semibold tracking-tight text-ink/70">
          {items.map((i) => (
            <span key={i} className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-gold" /> {i}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Verify snippet ---------- */
function VerifySnippet() {
  return (
    <section className="container-x py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="eyebrow"><span className="gold-rule" /> Featured Verification</div>
          <h2 className="mt-4 text-4xl font-bold text-navy md:text-5xl">
            Verify any product in seconds.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Scan a barcode or enter it manually. PIASA cross-references manufacturer registries,
            batch records, expiry data and recall lists to give you a clear safety verdict.
          </p>
          <ul className="mt-7 space-y-3 text-sm">
            {[
              "Manufacturer, batch, lot, expiry & origin",
              "Authenticity & recall status",
              "Downloadable verification certificate",
              "One-tap counterfeit reporting",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-4 text-gold" /> {t}
              </li>
            ))}
          </ul>
          <Link to="/verify" className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-elegant transition hover:bg-navy-deep">
            Open verification portal <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-border bg-card p-2 shadow-elegant">
            <div className="rounded-2xl bg-gradient-to-br from-muted to-background p-6 md:p-10">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-white p-6">
                  <div className="flex items-center justify-between">
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Enter barcode</div>
                    <ScanLine className="size-5 text-gold" />
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-muted/50 px-3 py-3">
                    <span className="font-mono text-lg tracking-[0.25em] text-navy">6 001234 567890</span>
                  </div>
                  <button className="mt-4 w-full rounded-xl bg-navy py-3 text-sm font-semibold text-white">Verify now</button>
                </div>
                <div className="rounded-2xl border border-success/30 bg-success/5 p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-success px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Verified</span>
                    <span className="text-xs text-muted-foreground">Ref #PIASA-9F2-7XK</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-navy">Pure Spring Water 1L</h3>
                  <p className="text-sm text-muted-foreground">Highveld Foods (Pty) Ltd · Midrand, ZA</p>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    {[
                      ["Batch", "B-204-AZ"], ["Lot", "L-77"],
                      ["Produced", "12 Mar 2026"], ["Expires", "11 Mar 2028"],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-lg border border-border bg-white px-3 py-2">
                        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</div>
                        <div className="font-medium text-navy">{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Process ---------- */
function ProcessSection() {
  const steps = [
    { icon: ScanLine, title: "Scan or enter", body: "Use your camera or type the barcode / QR code into the verification portal." },
    { icon: FileSearch, title: "Cross-reference", body: "PIASA validates against manufacturer, batch, expiry and recall databases." },
    { icon: ShieldCheck, title: "Receive verdict", body: "Green, amber or red status with a downloadable verification certificate." },
    { icon: AlertTriangle, title: "Report & act", body: "Flag suspicious products. PIASA investigates with authorities and partners." },
  ];
  return (
    <section className="bg-muted/40 py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="eyebrow"><span className="gold-rule" /> The Verification Process</div>
            <h2 className="mt-3 max-w-2xl text-4xl font-bold text-navy md:text-5xl">A four-step national standard for product trust.</h2>
          </div>
          <Link to="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold">
            Explore services <ChevronRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="group relative rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
              <div className="absolute right-5 top-5 font-display text-5xl font-bold text-muted">0{i + 1}</div>
              <div className="inline-flex size-12 items-center justify-center rounded-xl bg-navy text-gold">
                <s.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Services grid ---------- */
function ServicesGrid() {
  const services = [
    { icon: BadgeCheck, title: "Retailer Verification", body: "Independent audit and certification for retailers selling verified, authentic products." },
    { icon: Factory, title: "Supplier Verification", body: "Vetting of suppliers, distributors and importers across the supply chain." },
    { icon: ScanLine, title: "Product Authentication", body: "Barcode, QR and serialised batch verification for manufacturers and consumers." },
    { icon: FileSearch, title: "Compliance Audits", body: "Onsite and remote audits covering safety, labelling, expiry and origin." },
    { icon: AlertTriangle, title: "Counterfeit Investigations", body: "Consumer complaint investigations with traceability and enforcement liaison." },
    { icon: Users, title: "Consumer Awareness", body: "National campaigns, workshops and trusted education on product safety." },
  ];
  return (
    <section className="container-x py-20 md:py-28">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="eyebrow"><span className="gold-rule" /> Services</div>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold text-navy md:text-5xl">End-to-end product integrity programmes.</h2>
        </div>
        <Link to="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold">
          All services <ChevronRight className="size-4" />
        </Link>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <article key={s.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
            <div className="inline-flex size-12 items-center justify-center rounded-xl bg-gold/15 text-navy">
              <s.icon className="size-5" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-navy">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            <div className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-gold">
              Learn more <ArrowRight className="size-4" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Impact / stats ---------- */
function Impact() {
  const stats = [
    { v: "2.4M+", l: "Products verified" },
    { v: "1,800+", l: "Retailers audited" },
    { v: "540+", l: "Suppliers vetted" },
    { v: "98.7%", l: "Verification accuracy" },
  ];
  return (
    <section className="bg-navy text-white">
      <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <div className="eyebrow !text-gold"><span className="gold-rule" /> Our Impact</div>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">National scale. Local accountability.</h2>
          <p className="mt-5 max-w-md text-white/70">
            From spaza shops to national retailers — PIASA's verification infrastructure protects
            consumers and rewards businesses that trade with integrity.
          </p>
          <Link to="/about" className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-gold hover:text-gold">
            About PIASA <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="md:col-span-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          {stats.map((s) => (
            <div key={s.l} className="bg-navy-deep p-8">
              <div className="font-display text-4xl font-bold text-gold md:text-5xl">{s.v}</div>
              <div className="mt-2 text-sm text-white/65">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Partners ---------- */
function Partners() {
  const names = ["Highveld Foods", "Standard Retail Co.", "Cape Distributors", "Veritex Pharma", "Ubuntu Logistics", "AgriPure SA"];
  return (
    <section className="container-x py-16">
      <div className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        Trusted by manufacturers, retailers and distributors across South Africa
      </div>
      <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
        {names.map((n) => (
          <div key={n} className="flex items-center justify-center bg-card px-4 py-6 font-display text-sm font-semibold tracking-tight text-ink/60">
            {n}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  const t = [
    { q: "PIASA's verification programme gave our retail group an independent layer of trust we couldn't build alone.", a: "Naledi M.", r: "Head of Compliance, National Retail Group" },
    { q: "From batch traceability to recall coordination — the PIASA team operates at international standard.", a: "Dr. T. van Wyk", r: "Quality Director, Veritex Pharma" },
    { q: "As a consumer I scan everything now. The peace of mind is worth it.", a: "Sipho K.", r: "Johannesburg" },
  ];
  return (
    <section className="bg-muted/40 py-20 md:py-28">
      <div className="container-x">
        <div className="eyebrow"><span className="gold-rule" /> Voices</div>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold text-navy md:text-5xl">A standard that businesses and consumers trust.</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.map((x) => (
            <figure key={x.a} className="relative rounded-2xl border border-border bg-card p-7 shadow-sm">
              <Quote className="absolute right-6 top-6 size-8 text-gold/40" />
              <blockquote className="font-display text-lg leading-snug text-navy">"{x.q}"</blockquote>
              <figcaption className="mt-6 border-t border-border pt-4 text-sm">
                <div className="font-semibold text-navy">{x.a}</div>
                <div className="text-muted-foreground">{x.r}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- News teaser ---------- */
function NewsTeaser() {
  const news = [
    { tag: "Alert", title: "Recall: counterfeit cooking oil detected in Gauteng townships", date: "08 Jun 2026" },
    { tag: "Industry", title: "PIASA partners with SARS Customs on cross-border inspection pilot", date: "02 Jun 2026" },
    { tag: "Education", title: "How to read a barcode: a consumer's 2-minute guide", date: "27 May 2026" },
  ];
  return (
    <section className="container-x py-20 md:py-28">
      <div className="flex items-end justify-between">
        <div>
          <div className="eyebrow"><span className="gold-rule" /> Latest</div>
          <h2 className="mt-3 text-4xl font-bold text-navy md:text-5xl">News & consumer alerts</h2>
        </div>
        <Link to="/news" className="hidden md:inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold">
          All news <ChevronRight className="size-4" />
        </Link>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {news.map((n) => (
          <article key={n.title} className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
            <span className="self-start rounded-full bg-gold/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-navy">{n.tag}</span>
            <h3 className="mt-5 flex-1 font-display text-lg font-bold leading-snug text-navy group-hover:text-navy-deep">{n.title}</h3>
            <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
              <span>{n.date}</span>
              <ArrowRight className="size-4 text-gold" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Investor CTA ---------- */
function InvestorCTA() {
  return (
    <section className="container-x pb-24">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-navy to-navy-deep p-10 text-white md:p-16">
        <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-gold/20 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -left-20 size-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow !text-gold"><span className="gold-rule" /> Investors & Partners</div>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Help build South Africa's product trust infrastructure.</h2>
            <p className="mt-5 max-w-xl text-white/70">
              PIASA is scaling a national verification platform across retail, manufacturing and
              import sectors. Partner with us to shape consumer protection at scale.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link to="/investors" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy shadow-gold transition hover:brightness-105">
              <Sparkles className="size-4" /> Investor pack
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-gold hover:text-gold">
              <Building2 className="size-4" /> Partner with us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
