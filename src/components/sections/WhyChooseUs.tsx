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
    <section className="section-padding bg-gradient-to-b from-white to-ivory">
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Care that earns your trust, visit after visit"
          align="center"
          description="Every part of the Lotus Hospital experience is designed around one standard: how it feels for the patient in front of us."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((reason, i) => {
            const Icon = icons[reason.id as keyof typeof icons];
            return (
              <GlassCard key={reason.id} delay={i * 0.08}>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brick text-white shadow-gold">
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <h3 className="mt-6 text-xl font-medium text-brick-dark">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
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
