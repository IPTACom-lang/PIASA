import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/piasa-logo.png.asset.json";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="PIASA" className="h-14 w-14 rounded-md bg-white/5 object-contain p-1" />
            <div>
              <div className="font-display text-lg font-bold text-white">PIASA</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-gold">Product Integrity · South Africa</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/65">
            Protecting consumers and businesses by combating counterfeit, unsafe and misrepresented
            products through verification, compliance and supply-chain integrity.
          </p>
          <div className="flex gap-3">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 transition hover:border-gold hover:text-gold"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Verification" links={[
          ["/verify", "Scan a product"],
          ["/verify", "Request verification"],
          ["/report", "Report counterfeit"],
          ["/services", "Compliance audits"],
        ]} />
        <FooterCol title="Organisation" links={[
          ["/about", "About PIASA"],
          ["/services", "Services"],
          ["/membership", "Membership"],
          ["/training", "Training & events"],
          ["/investors", "Investors & partners"],
        ]} />
        <FooterCol title="Directories" links={[
          ["/retailers", "Verified retailers"],
          ["/suppliers", "Verified suppliers"],
          ["/news", "News & alerts"],
          ["/contact", "Contact"],
        ]} />

        <div className="lg:col-span-2 space-y-3 text-sm">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Contact</div>
          <a href="mailto:PIASA.safe@gmail.com" className="flex items-center gap-2 hover:text-white">
            <Mail className="size-4 text-gold" /> PIASA.safe@gmail.com
          </a>
          <a href="tel:+27639327925" className="flex items-center gap-2 hover:text-white">
            <Phone className="size-4 text-gold" /> 063 932 7925
          </a>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 text-gold" />
            <span>Midrand, Gauteng<br />South Africa</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Product Integrity Association of South Africa (Pty) Ltd. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">POPIA</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="lg:col-span-2 space-y-3 text-sm">
      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">{title}</div>
      <ul className="space-y-2">
        {links.map(([to, label]) => (
          <li key={label}>
            <Link to={to} className="text-white/70 transition hover:text-white">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
