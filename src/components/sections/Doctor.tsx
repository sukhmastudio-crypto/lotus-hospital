"use client";

import { motion } from "framer-motion";
import { GraduationCap, Bone, ArrowRight } from "lucide-react";
import OptimizedImage from "@/components/ui/OptimizedImage";

const education = ["MBBS", "MS (Orthopedics)"];

export default function Doctor() {
  return (
    <section id="doctor" className="section-padding bg-brick-dark">
      <div className="mx-auto grid max-w-content items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-2 lg:order-1"
        >
          <OptimizedImage
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1400&auto=format&fit=crop"
            alt="Dr. Depender Ghalayan, Orthopedic Specialist at Lotus Hospital"
            width={560}
            height={680}
            className="h-full w-full rounded-xl2 object-cover"
            wrapperClassName="rounded-xl2 shadow-glass-lg aspect-[4/5] max-w-md"
          />
          <div className="glass-dark absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl px-5 py-4 text-white sm:left-auto sm:-right-6">
            <Bone size={22} className="text-gold" strokeWidth={1.75} />
            <div>
              <p className="text-lg font-semibold leading-none">8+ Yrs</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-white/60">
                Experience
              </p>
            </div>
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow text-gold">Meet Our Specialist</p>
          <h2 className="gold-underline mt-4 inline-block text-4xl font-medium text-white sm:text-5xl">
            Dr. Depender Ghalayan
          </h2>
          <p className="mt-3 text-sm uppercase tracking-[0.2em] text-white/50">
            Orthopedic Specialist
          </p>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70">
            Dr. Ghalayan leads orthopedic and spine care at Lotus Hospital,
            known for taking time to explain every diagnosis clearly before
            recommending treatment. His approach favours precision, patience
            and honest conversation over rushed consultations.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {education.map((degree) => (
              <span
                key={degree}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80"
              >
                <GraduationCap size={16} className="text-gold" />
                {degree}
              </span>
            ))}
          </div>

          <a href="#contact" className="btn-primary group mt-10 w-fit">
            Book an Appointment
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
