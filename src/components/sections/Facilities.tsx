"use client";

import { motion } from "framer-motion";
import {
  BedDouble,
  Siren,
  Wind,
  HeartPulse,
  Microscope,
  TestTube,
  Baby,
  MessagesSquare,
  Building2
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { facilities } from "@/lib/data";

const icons = {
  beds: BedDouble,
  emergency: Siren,
  oxygen: Wind,
  ecg: HeartPulse,
  lab: Microscope,
  sample: TestTube,
  anc: Baby,
  counselling: MessagesSquare,
  infrastructure: Building2
};

export default function Facilities() {
  return (
    <section
  id="facilities"
  className="relative overflow-hidden section-padding bg-gradient-to-b from-[#faf8f6] via-white to-[#f8f3ef]"
>
  <div
  aria-hidden
  className="absolute left-[-180px] top-10 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[140px]"
></div>

<div
  aria-hidden
  className="absolute right-[-180px] bottom-0 h-[380px] w-[380px] rounded-full bg-brick/10 blur-[130px]"
></div>

<div className="relative z-10 mx-auto max-w-content"></div>
      <SectionHeading
        eyebrow="Infrastructure"
        title="Facilities built for round-the-clock care"
        align="center"
        description="A 50-bed facility equipped and staffed to respond at any hour, without compromising on comfort."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {facilities.map((facility, i) => {
          const Icon = icons[facility.id as keyof typeof icons];
          return (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group rounded-[28px] border border-brick/10 bg-white/80 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-gold/40 hover:shadow-glass-lg"
            >
              <Icon
                size={24}
                strokeWidth={1.5}
                className="text-brick transition-all duration-500 group-hover:scale-110 group-hover:text-gold"
              />
              <h3 className="mt-5 text-lg font-medium text-brick-dark">
                {facility.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                {facility.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
