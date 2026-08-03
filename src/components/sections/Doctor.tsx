"use client";

import { motion } from "framer-motion";
import { GraduationCap, Bone, ArrowRight } from "lucide-react";
import OptimizedImage from "@/components/ui/OptimizedImage";

const education = [
  "MBBS",
  "MS (Orthopedics)",
  "Patient First Approach"
];

export default function Doctor() {
  return (
    <section
  id="doctor"
  className="relative overflow-hidden section-padding bg-gradient-to-b from-[#2b1715] via-[#3b211e] to-[#1f1210]"
>
  <div
  aria-hidden
  className="absolute left-[-180px] top-16 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[150px]"
></div>

<div
  aria-hidden
  className="absolute right-[-160px] bottom-0 h-[360px] w-[360px] rounded-full bg-brick/20 blur-[130px]"
></div>

<div className="relative z-10 mx-auto grid max-w-content items-center gap-16 lg:grid-cols-2">
      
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
            className="h-full w-full rounded-[32px] object-cover"
            wrapperClassName="rounded-[32px] border border-white/10 shadow-glass-lg aspect-[4/5] max-w-md overflow-hidden"
          />
          <div className="glass-dark absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl px-5 py-4 text-white sm:left-auto sm:-right-6">
            <Bone size={22} className="text-gold" strokeWidth={1.75} />
            <div>
              <p className="text-3xl font-bold leading-none text-gold">8+</p>
<p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/70">
  Years of Clinical Experience
</p>
            </div>
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow text-gold">Meet Our Specialist</p>
          <h2 className="gold-underline mt-4 inline-block text-5xl font-semibold tracking-tight text-white sm:text-6xl">
  Dr. Depender Ghalayan
</h2>
          <p className="mt-8 text-base font-medium uppercase tracking-[0.35em] text-gold/90">
  Senior Orthopedic & Spine Specialist
</p>
<p className="mt-6 max-w-lg text-base leading-relaxed text-white/70">
  Dr. Ghalayan leads orthopedic and spine care at Lotus Hospital,
  known for taking time to explain every diagnosis clearly before
  recommending treatment. His approach favours precision, patience
  and honest conversation over rushed consultations.
</p>
          <div className="mt-8 border-l-2 border-gold pl-6">
  <p className="text-lg italic leading-relaxed text-white/80">
    &ldquo;Every patient deserves time, transparency and the highest standard of care.&rdquo;
  </p>
</div>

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
