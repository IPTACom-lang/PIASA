import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { ScanLine, ShieldCheck, AlertTriangle, Download, Camera, QrCode, ArrowRight, Loader2 } from "lucide-react";

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "Verify a Product — PIASA Barcode & QR Verification Portal" },
      { name: "description", content: "Scan or enter a barcode to instantly verify product authenticity, safety, expiry and origin with PIASA." },
      { property: "og:title", content: "PIASA Product Verification Portal" },
      { property: "og:description", content: "Instant authenticity and safety verification for consumers." },
    ],
  }),
  component: Verify,
});

type Status = "idle" | "loading" | "verified" | "pending" | "danger";

function Verify() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setStatus("loading");
    setTimeout(() => {
      // simple demo logic
      const last = code.trim().slice(-1);
      if (["0", "2", "4", "6", "8"].includes(last)) setStatus("verified");
      else if (["1", "3"].includes(last)) setStatus("pending");
      else setStatus("danger");
    }, 1000);
  };

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Verification Portal"
        title="Scan, enter or upload a barcode."
        description="PIASA cross-references manufacturer records, batch data and recall lists to give you a clear safety verdict in seconds."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Input */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-elegant">
              <div className="flex items-center gap-3 text-navy">
                <div className="inline-flex size-11 items-center justify-center rounded-xl bg-gold/15 text-navy">
                  <ScanLine className="size-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold">Verify a product</h2>
                  <p className="text-xs text-muted-foreground">Camera, manual entry or QR code</p>
                </div>
              </div>

              <form onSubmit={submit} className="mt-6 space-y-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Barcode / GTIN
                </label>
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  inputMode="numeric"
                  placeholder="6 001234 567890"
                  className="w-full rounded-xl border border-border bg-muted/40 px-4 py-3.5 font-mono text-lg tracking-[0.2em] text-navy outline-none transition focus:border-gold focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-sm font-semibold text-white shadow-elegant transition hover:bg-navy-deep disabled:opacity-70"
                >
                  {status === "loading" ? <Loader2 className="size-4 animate-spin" /> : <ShieldCheck className="size-4" />}
                  {status === "loading" ? "Verifying…" : "Verify now"}
                </button>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-navy hover:border-gold">
                    <Camera className="size-4" /> Camera
                  </button>
                  <button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-navy hover:border-gold">
                    <QrCode className="size-4" /> QR code
                  </button>
                </div>
              </form>

              <div className="mt-6 rounded-xl border border-border bg-muted/40 p-4 text-xs text-muted-foreground">
                Status legend — <span className="font-semibold text-success">Green</span>: verified safe ·
                <span className="font-semibold text-warning"> Amber</span>: pending ·
                <span className="font-semibold text-danger"> Red</span>: unsafe / counterfeit.
              </div>
            </div>
          </div>

          {/* Result */}
          <div className="lg:col-span-7">
            <Result status={status} code={code} />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Result({ status, code }: { status: Status; code: string }) {
  if (status === "idle") {
    return (
      <div className="grid h-full place-items-center rounded-3xl border border-dashed border-border bg-muted/30 p-16 text-center">
        <div>
          <ScanLine className="mx-auto size-10 text-muted-foreground" />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Enter a barcode on the left or use the camera to begin verification.
          </p>
        </div>
      </div>
    );
  }
  if (status === "loading") {
    return (
      <div className="grid h-full place-items-center rounded-3xl border border-border bg-card p-16 text-center">
        <Loader2 className="size-8 animate-spin text-gold" />
      </div>
    );
  }

  const cfg = {
    verified: { badge: "VERIFIED", ring: "border-success/40", chip: "bg-success text-white", text: "text-success", icon: ShieldCheck, headline: "Verified safe for use." },
    pending: { badge: "PENDING", ring: "border-warning/50", chip: "bg-warning text-navy", text: "text-warning", icon: Loader2, headline: "Verification pending — proceed with caution." },
    danger: { badge: "UNSAFE", ring: "border-danger/50", chip: "bg-danger text-white", text: "text-danger", icon: AlertTriangle, headline: "Warning: product is unsafe, recalled or suspected counterfeit." },
  }[status]!;

  const Icon = cfg.icon;

  return (
    <div className={`rounded-3xl border-2 ${cfg.ring} bg-card p-8 shadow-elegant`}>
      <div className="flex items-center justify-between">
        <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${cfg.chip}`}>{cfg.badge}</span>
        <span className="font-mono text-xs text-muted-foreground">Ref #PIASA-{code.slice(-3) || "000"}-7XK</span>
      </div>
      <div className="mt-5 flex items-start gap-4">
        <Icon className={`size-9 ${cfg.text}`} />
        <div>
          <h3 className="font-display text-2xl font-bold text-navy">{cfg.headline}</h3>
          <p className="mt-1 text-sm text-muted-foreground">Barcode {code || "—"} — cross-referenced against PIASA manufacturer and recall databases.</p>
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Row k="Product" v="Pure Spring Water 1L" />
        <Row k="Manufacturer" v="Highveld Foods (Pty) Ltd" />
        <Row k="Address" v="Midrand, Gauteng" />
        <Row k="Contact" v="info@highveldfoods.co.za" />
        <Row k="Country of origin" v="South Africa" />
        <Row k="Importer" v="Not applicable" />
        <Row k="Category" v="Beverages — Water" />
        <Row k="Batch / Lot" v="B-204-AZ / L-77" />
        <Row k="Production" v="12 Mar 2026" />
        <Row k="Expiry" v="11 Mar 2028" />
        <Row k="Certification" v="PIASA Verified · GS1 registered" />
        <Row k="Safety rating" v="A · 94/100" />
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white">
          <Download className="size-4" /> Download certificate
        </button>
        <Link to="/report" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-navy hover:border-gold">
          <AlertTriangle className="size-4" /> Report this product
        </Link>
        <a href="#" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-navy hover:border-gold">
          Manufacturer website <ArrowRight className="size-4" />
        </a>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 px-4 py-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</div>
      <div className="mt-0.5 text-sm font-medium text-navy">{v}</div>
    </div>
  );
}
