"use client";

import {
  HeartHandshake,
  GraduationCap,
  Cpu,
  Siren,
  Microscope,
  Wallet
} from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyChooseUs } from "@/lib/data";

const icons = {
  "patient-first": HeartHandshake,
  specialists: GraduationCap,
  equipment: Cpu,
  emergency: Siren,
  diagnostics: Microscope,
  affordable: Wallet
};

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden bg-gradient-to-b from-[#fffdfb] via-white to-[#f7f3ef]">
      <div
  aria-hidden
  className="absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-gold/15 blur-[140px]"
></div>

<div
  aria-hidden
  className="absolute right-[-150px] bottom-0 h-[350px] w-[350px] rounded-full bg-brick/15 blur-[120px]"
></div>
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Care that earns your trust, visit after visit"
          align="center"
          description="Every part of the Lotus Hospital experience is designed around one standard: how it feels for the patient in front of us."
        />

        <div
  className="relative z-10 mt-20 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3"
>
          {whyChooseUs.map((reason, i) => {
            const Icon = icons[reason.id as keyof typeof icons];
            return (
              <GlassCard key={reason.id} delay={i * 0.08}>
                <div
  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/20 bg-gradient-to-br from-brick via-[#9b5752] to-brick-dark text-white shadow-xl transition-all duration-500 hover:-translate-y-1 hover:scale-105"
>
                  <Icon size={28} strokeWidth={1.8} />
                </div>
                <h3
  className="mt-7 text-2xl font-semibold tracking-tight text-brick-dark transition-colors duration-300 group-hover:text-brick"
>
                  {reason.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-ink/65">
                  {reason.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
