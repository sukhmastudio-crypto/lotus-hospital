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
    <section id="services" className="section-padding mx-auto max-w-content">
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
              className="group relative overflow-hidden rounded-2xl border border-brick/10 bg-white p-7 transition-all duration-400 hover:-translate-y-1 hover:border-brick/20 hover:shadow-glass-lg"
            >
              <div
                aria-hidden
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-brick/8 to-gold/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brick to-brick-dark text-white">
                <Icon size={20} strokeWidth={1.75} />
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
    </section>
  );
}
