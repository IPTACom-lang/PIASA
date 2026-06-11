import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Mail, Phone, MapPin, MessageCircle, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact PIASA — Midrand, Gauteng" },
      { name: "description", content: "Get in touch with the Product Integrity Association of South Africa. Email, phone, WhatsApp and office location in Midrand, Gauteng." },
      { property: "og:title", content: "Contact PIASA" },
      { property: "og:description", content: "We're here to help — consumers, businesses, regulators and media." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact"
        title="We're here to help."
        description="Consumers, businesses, regulators and media — reach the PIASA team directly."
      />

      <section className="container-x grid gap-10 py-16 lg:grid-cols-12 md:py-24">
        <aside className="lg:col-span-4 space-y-4">
          <ContactCard icon={Mail} title="Email" value="PIASA.safe@gmail.com" href="mailto:PIASA.safe@gmail.com" />
          <ContactCard icon={Phone} title="Phone" value="063 932 7925" href="tel:+27639327925" />
          <ContactCard icon={MessageCircle} title="WhatsApp Business" value="Chat with PIASA" href="https://wa.me/27639327925" />
          <ContactCard icon={MapPin} title="Office" value={`Midrand, Gauteng\nSouth Africa`} />
        </aside>

        <div className="lg:col-span-8">
          {sent ? (
            <div className="rounded-3xl border border-success/40 bg-success/5 p-10 text-center">
              <CheckCircle2 className="mx-auto size-12 text-success" />
              <h2 className="mt-5 font-display text-2xl font-bold text-navy">Message sent</h2>
              <p className="mt-2 text-muted-foreground">We'll respond within one business day.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="rounded-3xl border border-border bg-card p-8 shadow-sm md:p-10"
            >
              <h2 className="font-display text-2xl font-bold text-navy">Send a message</h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <F label="Full name *"><input required className={cls} /></F>
                <F label="Email *"><input required type="email" className={cls} /></F>
                <F label="Phone"><input className={cls} /></F>
                <F label="I am a">
                  <select className={cls}>
                    <option>Consumer</option><option>Retailer</option><option>Supplier</option><option>Manufacturer</option><option>Investor / Partner</option><option>Media</option><option>Government</option>
                  </select>
                </F>
                <div className="md:col-span-2"><F label="Message *"><textarea required rows={6} className={cls + " resize-none"} /></F></div>
              </div>
              <button className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-elegant">Send message</button>
            </form>
          )}

          <div className="mt-10 overflow-hidden rounded-3xl border border-border">
            <iframe
              title="PIASA office location"
              src="https://www.google.com/maps?q=Midrand%2C+Gauteng%2C+South+Africa&output=embed"
              className="h-80 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

const cls = "w-full rounded-xl border border-border bg-muted/40 px-3 py-3 text-sm text-navy outline-none transition focus:border-gold focus:bg-white";

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>{children}</label>;
}

function ContactCard({ icon: Icon, title, value, href }: { icon: any; title: string; value: string; href?: string }) {
  const inner = (
    <>
      <div className="inline-flex size-11 items-center justify-center rounded-xl bg-gold/15 text-navy">
        <Icon className="size-5" />
      </div>
      <div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{title}</div>
      <div className="mt-1 whitespace-pre-line text-base font-medium text-navy">{value}</div>
    </>
  );
  return href ? (
    <a href={href} className="block rounded-2xl border border-border bg-card p-6 transition hover:border-gold hover:shadow-elegant">{inner}</a>
  ) : (
    <div className="rounded-2xl border border-border bg-card p-6">{inner}</div>
  );
}
