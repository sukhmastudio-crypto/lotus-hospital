"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Flower2,
  Heart,
  Sparkles,
  Stethoscope,
  Baby,
  HeartHandshake,
  Syringe,
  Activity,
  Bone,
  Scissors,
  Microscope,
  MessagesSquare,
  Siren,
  Sparkle,
  ScanLine,
  Droplet,
  HeartPulse,
  Zap,
  TestTube,
  Wind,
  UserCheck,
  type LucideIcon
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Flower2,
  Heart,
  Sparkles,
  Stethoscope,
  Baby,
  HeartHandshake,
  Syringe,
  Activity,
  Bone,
  Scissors,
  Microscope,
  MessagesSquare,
  Siren,
  Sparkle,
  ScanLine,
  Droplet,
  HeartPulse,
  Zap,
  TestTube,
  Wind,
  UserCheck
};

const categories = [
  { id: "all", label: "All Services" },
  { id: "women-care", label: "Women Care" },
  { id: "orthopedic", label: "Orthopedic" },
  { id: "diagnostics", label: "Diagnostics" },
  { id: "dental", label: "Dental" },
  { id: "emergency", label: "Emergency" }
] as const;

export default function Services() {
  const [active, setActive] = useState<(typeof categories)[number]["id"]>("all");

  const filtered = useMemo(
    () => (active === "all" ? services : services.filter((s) => s.category === active)),
    [active]
  );

  return (
    <section
  id="services"
  className="section-padding relative overflow-hidden bg-gradient-to-b from-[#faf8f6] via-white to-[#f7f2ee]"
>

  <div
    aria-hidden
    className="absolute -left-44 top-20 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[140px]"
  ></div>

  <div
    aria-hidden
    className="absolute -right-32 bottom-0 h-[340px] w-[340px] rounded-full bg-brick/10 blur-[120px]"
  ></div>

  <div className="relative z-10 mx-auto max-w-content">

    <SectionHeading
      eyebrow="What We Treat"
        title="A full spectrum of specialised care"
        description="From women's health to orthopedics, diagnostics and emergency response — every service is delivered by the same unhurried, precise standard of care."
      />

      <div
        role="tablist"
        aria-label="Filter services by department"
        className="mt-10 flex flex-wrap gap-2"
      >
        {categories.map((cat) => (
          <button
            key={cat.id}
            role="tab"
            aria-selected={active === cat.id}
            onClick={() => setActive(cat.id)}
            className={cn(
              "rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300",
              active === cat.id
                ? "border-brick bg-brick text-white shadow-gold"
                : "border-brick/15 bg-white text-ink/60 hover:border-brick/40 hover:text-brick"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service, i) => {
          const Icon = iconMap[service.icon] ?? Sparkles;
          return (
            <motion.div
              key={service.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
              className="group relative overflow-hidden rounded-[28px] border border-white/40 bg-white/70 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-gold/50 hover:shadow-glass-lg"
            >
              <div
                aria-hidden
                className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-gold/20 via-brick/10 to-transparent opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100"
              />
              <div
  className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brick via-[#9b5752] to-brick-dark text-white shadow-gold transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
>
                <Icon size={28} strokeWidth={1.8} />
              </div>
              <h3 className="relative mt-5 text-lg font-medium text-brick-dark">
                {service.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-ink/60">
                {service.description}
              </p>
            </motion.div>
          );
        })}
     </div>

    </div>
  </section>
);
}