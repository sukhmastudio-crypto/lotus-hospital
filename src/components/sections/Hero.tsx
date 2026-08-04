"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { heroStats, siteConfig } from "@/lib/data";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 }
  }
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export default function Hero() {
  return (
    <section className="relative flex min-h-[65vh] items-center overflow-hidden bg-brick-dark">
      <Image
        src="/images/hero-premium.jpeg"
        alt="Modern hospital corridor bathed in soft natural light"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center brightness-[0.88] contrast-100 saturate-105 scale-100 transition-transform duration-[12000ms] hover:scale-105"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[#1b0f0d]/88 via-[#4b2623]/62 to-[#8B4A45]/22"
      />
      <div
        aria-hidden
       className="absolute inset-0 bg-gradient-to-r from-[#1b0f0d]/92 via-[#2b1715]/45 to-transparent"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-content flex-col justify-center px-6 py-20 sm:px-10 lg:px-16 lg:py-24"
      >
        

        <motion.h1
          variants={item}
          className="mt-8 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white drop-shadow-2xl sm:text-5xl lg:text-6xl"
style={{ textShadow: "0 10px 40px rgba(0,0,0,0.60)" }}
        >
          {siteConfig.tagline}
        </motion.h1>

        <motion.p
  variants={item}
  className="mt-4 w-fit max-w-2xl rounded-2xl border border-white/25 bg-white/5 px-5 py-3 text-lg leading-relaxed text-white/95 shadow-xl backdrop-blur-md transition-all duration-300 hover:bg-white/10"
>
          {siteConfig.subtagline}
        </motion.p>

        <motion.div
  variants={item}
  className="mt-10 flex flex-wrap items-center gap-4"
>
  <a href="#appointment-form" className="btn-primary group">
    Book Appointment
    <ArrowRight
      size={16}
      className="transition-transform group-hover:translate-x-1"
    />
  </a>

  <a
    href="#services"
   className="group inline-flex items-center justify-center rounded-full border-2 border-white/55 bg-white/5 px-7 py-3 text-sm font-medium tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-gold hover:bg-white/12 hover:shadow-[0_0_25px_rgba(212,175,55,0.18)]"
  >
    Explore Services
    <ArrowRight
  size={16}
  className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
/>
  </a>
</motion.div>

        <motion.div
  variants={item}
  className="glass mt-8 inline-grid w-fit grid-cols-2 gap-3 rounded-[28px] border border-white/15 bg-black/35 p-4 backdrop-blur-3xl sm:grid-cols-4 lg:p-5"
>
          {heroStats.map((stat) => (
            <div
  key={stat.id}
  className="rounded-2xl border border-white/8 bg-white/4 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white/8"
>
              <p className="font-display text-4xl font-bold text-gold">
                {stat.value}
              </p>
              <p className="mt-6 text-xs uppercase tracking-[0.25em] text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to next section"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 text-white/70 sm:flex"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}