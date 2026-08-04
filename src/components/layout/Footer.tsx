import Link from "next/link";
import { Facebook, Instagram, Linkedin, Flower2 } from "lucide-react";
import { navLinks, siteConfig, services } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  const featuredServices = services.slice(0, 6);

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#1b0f0d] via-[#2a1715] to-[#140c0b] text-white/80">
      <div
  aria-hidden
  className="absolute left-[-180px] top-0 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[150px]"
></div>

<div
  aria-hidden
  className="absolute right-[-180px] bottom-0 h-[380px] w-[380px] rounded-full bg-brick/20 blur-[140px]"
></div>

<div className="relative z-10"></div>
      <div className="mx-auto grid max-w-content gap-12 px-6 py-20 sm:px-10 lg:grid-cols-4 lg:px-16">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold text-white">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold shadow-glass">
              <Flower2 size={18} strokeWidth={1.75} />
            </span>
            {siteConfig.name}
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            {siteConfig.subtagline}
          </p>
          <div className="mt-6 flex items-center gap-3">
  {[
    {
      Icon: Facebook,
      href: "https://www.facebook.com/lotusharyana?mibextid=ZbWKwL",
      label: "Facebook",
    },
    {
      Icon: Instagram,
      href: "https://www.instagram.com/lotushospitalofficial?igsh=MXJzNmExM3FrcW5lbg==",
      label: "Instagram",
    },
    {
      Icon: Linkedin,
      href: "https://www.linkedin.com/in/payal-gahlyan-978296366?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      label: "LinkedIn",
    },
  ].map(({ Icon, href, label }, i) => (
    <a
      key={i}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-gold/10 hover:text-gold"
    >
      <Icon size={16} />
    </a>
  ))}
</div>
        </div>

        <div>
          <p className="eyebrow text-gold">Quick Links</p>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold">Services</p>
          <ul className="mt-5 space-y-3 text-sm">
            {featuredServices.map((service) => (
              <li key={service.id}>
                <a href="#services" className="transition-colors hover:text-white">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/10 bg-black/10 backdrop-blur-sm">
        <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-white/50 sm:flex-row sm:px-10 lg:px-16">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state}{" "}
            {siteConfig.address.pincode}
          </p>
        </div>
      </div>
    </footer>
  );
}
