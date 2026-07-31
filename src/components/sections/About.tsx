"use client";

import { motion } from "framer-motion";
import OptimizedImage from "@/components/ui/OptimizedImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { ShieldCheck, Target, Eye } from "lucide-react";
import { siteConfig } from "@/lib/data";

const values = [
  {
    icon: ShieldCheck,
    title: "Our Mission",
    description:
      "To deliver advanced, patient-focused healthcare that treats every person with the dignity, clarity and attention they deserve."
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the most trusted multi-speciality hospital in Panipat, known equally for clinical excellence and human warmth."
  },
  {
    icon: Target,
    title: "Our Values",
    description:
      "Transparency, precision and compassion guide every consultation, procedure and conversation at Lotus Hospital."
  }
];

export default function About() {
  return (
    <section id="about" className="section-padding mx-auto max-w-content">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <OptimizedImage
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop"
            alt="Lotus Hospital clinical team reviewing patient care"
            width={640}
            height={760}
            className="h-full w-full rounded-xl2 object-cover"
            wrapperClassName="rounded-xl2 shadow-glass-lg aspect-[4/5]"
          />
          <div className="glass absolute -bottom-6 -right-6 hidden rounded-2xl px-6 py-5 sm:block">
            <p className="font-display text-3xl font-semibold text-brick-dark">
              {new Date().getFullYear() - siteConfig.established}+
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
              Years of Service
            </p>
          </div>
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="Trusted care, built on Panipat's own doorstep"
            description={`Founded in ${siteConfig.established}, Lotus Hospital began with a simple aim: bring dependable, modern healthcare closer to families in Panipat. Today, our ${siteConfig.beds}-bed facility combines experienced specialists with continually maintained diagnostic and treatment technology.`}
          />

          <div className="mt-10 space-y-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-brick/8 text-brick">
                  <value.icon size={20} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-brick-dark">{value.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/60">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
