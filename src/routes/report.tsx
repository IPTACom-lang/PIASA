import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { AlertTriangle, Upload, MapPin, ShieldCheck, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Report a Counterfeit Product — PIASA" },
      { name: "description", content: "Confidentially report counterfeit, expired or unsafe products to PIASA. Upload evidence and track your case." },
      { property: "og:title", content: "Report a Counterfeit or Unsafe Product" },
      { property: "og:description", content: "Help PIASA protect consumers." },
    ],
  }),
  component: Report,
});

function Report() {
  const [submitted, setSubmitted] = useState<string | null>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted("PIASA-" + Math.random().toString(36).slice(2, 8).toUpperCase());
  };

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Report a Product"
        title="See something unsafe? Report it confidentially."
        description="Your report helps PIASA investigate counterfeit, expired and dangerous products and protects fellow consumers."
      />

      <section className="container-x grid gap-10 py-16 lg:grid-cols-12 md:py-24">
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-border bg-card p-6">
            <AlertTriangle className="size-6 text-danger" />
            <h3 className="mt-4 font-display text-lg font-bold text-navy">What to report</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>· Suspected counterfeit branded goods</li>
              <li>· Expired food, medicine or cosmetics for sale</li>
              <li>· Mislabelled or misrepresented products</li>
              <li>· Illegal imports or unsafe goods</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <ShieldCheck className="size-6 text-gold" />
            <h3 className="mt-4 font-display text-lg font-bold text-navy">Confidential by design</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Reports are encrypted and POPIA-compliant. You may submit anonymously — PIASA still investigates every credible report.
            </p>
          </div>
        </aside>

        <div className="lg:col-span-8">
          {submitted ? (
            <div className="rounded-3xl border border-success/40 bg-success/5 p-10 text-center">
              <CheckCircle2 className="mx-auto size-12 text-success" />
              <h2 className="mt-5 font-display text-3xl font-bold text-navy">Report received</h2>
              <p className="mt-3 text-muted-foreground">Your case tracking number is</p>
              <div className="mx-auto mt-3 inline-block rounded-xl border border-success/40 bg-white px-6 py-3 font-mono text-2xl font-bold text-navy">{submitted}</div>
              <p className="mt-5 text-sm text-muted-foreground">A confirmation has been sent to your email. The PIASA investigations desk will follow up within 48 hours.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-8 shadow-sm md:p-10">
              <h2 className="font-display text-2xl font-bold text-navy">Submit a report</h2>
              <p className="mt-1 text-sm text-muted-foreground">All fields marked * are required.</p>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <Field label="Product name *"><input required className={inputCls} placeholder="e.g. Pure Spring Water 1L" /></Field>
                <Field label="Brand / manufacturer"><input className={inputCls} /></Field>
                <Field label="Barcode (if known)"><input className={inputCls + " font-mono"} placeholder="6 001234 567890" /></Field>
                <Field label="Category"><select className={inputCls}><option>Food & Beverage</option><option>Pharmacy</option><option>Cosmetics</option><option>Electronics</option><option>Other</option></select></Field>
                <Field label="Where was it bought? *">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <input required className={inputCls + " pl-9"} placeholder="Store, city, province" />
                  </div>
                </Field>
                <Field label="Incident date"><input type="date" className={inputCls} /></Field>
                <div className="md:col-span-2">
                  <Field label="Describe the issue *">
                    <textarea required rows={5} className={inputCls + " resize-none"} placeholder="Tell us what you noticed — packaging, smell, expiry, suspected counterfeit, etc." />
                  </Field>
                </div>
                <div className="md:col-span-2">
                  <Field label="Upload evidence (photos, receipt)">
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/40 px-4 py-8 text-sm text-muted-foreground hover:border-gold">
                      <Upload className="size-4" /> Drop files or click to upload (max 10MB)
                      <input type="file" multiple className="sr-only" />
                    </label>
                  </Field>
                </div>
              </div>

              <div className="mt-8 grid gap-5 border-t border-border pt-6 md:grid-cols-2">
                <Field label="Your name (optional)"><input className={inputCls} /></Field>
                <Field label="Email (optional)"><input type="email" className={inputCls} /></Field>
              </div>

              <label className="mt-5 flex items-start gap-3 text-sm text-muted-foreground">
                <input type="checkbox" className="mt-1 size-4 accent-navy" />
                Submit this report anonymously.
              </label>

              <button type="submit" className="mt-8 inline-flex items-center gap-2 rounded-full bg-danger px-6 py-3 text-sm font-semibold text-white shadow-elegant">
                <AlertTriangle className="size-4" /> Submit report
              </button>
            </form>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

const inputCls = "w-full rounded-xl border border-border bg-muted/40 px-3 py-3 text-sm text-navy outline-none transition focus:border-gold focus:bg-white";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
