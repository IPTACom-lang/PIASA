import { Link } from "@tanstack/react-router";
import { useState } from "react";
import logoAsset from "@/assets/piasa-logo.png.asset.json";
import { Menu, X, ShieldCheck } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/verify", label: "Verify Product" },
  { to: "/retailers", label: "Retailers" },
  { to: "/suppliers", label: "Suppliers" },
  { to: "/membership", label: "Membership" },
  { to: "/news", label: "News" },
  { to: "/investors", label: "Investors" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="bg-navy text-[11px] text-white/80">
        <div className="container-x flex h-8 items-center justify-between">
          <span className="flex items-center gap-2">
            <ShieldCheck className="size-3.5 text-gold" />
            South Africa's independent product verification authority
          </span>
          <span className="hidden sm:block">POPIA · GDPR compliant · 24/7 verification</span>
        </div>
      </div>
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoAsset.url} alt="PIASA logo" className="h-12 w-12 object-contain" />
          <div className="leading-tight">
            <div className="font-display text-[15px] font-bold tracking-tight text-navy">PIASA</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Product Integrity · SA</div>
          </div>
        </Link>
        <nav className="hidden xl:flex items-center gap-7">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-[13px] font-medium text-ink/80 transition hover:text-navy"
              activeProps={{ className: "text-navy" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Link to="/report" className="text-[13px] font-semibold text-danger hover:underline">
            Report a product
          </Link>
          <Link
            to="/verify"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[13px] font-semibold text-white shadow-elegant transition hover:bg-navy-deep"
          >
            Scan Product
          </Link>
        </div>
        <button
          aria-label="Open menu"
          onClick={() => setOpen((o) => !o)}
          className="xl:hidden inline-flex size-10 items-center justify-center rounded-md border border-border"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <div className="xl:hidden border-t border-border bg-background">
          <div className="container-x grid grid-cols-2 gap-2 py-4">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink/80 hover:bg-muted"
                activeProps={{ className: "bg-muted text-navy" }}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/report"
              onClick={() => setOpen(false)}
              className="col-span-2 rounded-md bg-danger/10 px-3 py-2 text-sm font-semibold text-danger"
            >
              Report a counterfeit product
            </Link>
            <Link
              to="/verify"
              onClick={() => setOpen(false)}
              className="col-span-2 rounded-md bg-navy px-3 py-3 text-center text-sm font-semibold text-white"
            >
              Scan a Product
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
