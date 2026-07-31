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
    <section className="relative flex min-h-screen items-center overflow-hidden bg-brick-dark">
      <Image
        src="https://images.unsplash.com/photo-1587351021355-a479a299d2f9?q=80&w=2400&auto=format&fit=crop"
        alt="Modern hospital corridor bathed in soft natural light"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-70"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-brick-dark via-brick-dark/70 to-brick-dark/40"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-brick-dark/60 via-transparent to-transparent"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-content flex-col px-6 pt-32 sm:px-10 lg:px-16"
      >
        <motion.p variants={item} className="eyebrow text-gold">
          Est. {siteConfig.established} &middot; Panipat, Haryana
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-6 max-w-3xl text-5xl font-medium leading-[1.1] text-white sm:text-6xl lg:text-7xl"
        >
          {siteConfig.tagline}
        </motion.h1>

        <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
          {siteConfig.subtagline}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#contact" className="btn-primary group">
            Book Appointment
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#services" className="btn-secondary bg-white/5 text-white border-white/25 hover:bg-white/15 hover:text-white">
            Explore Services
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="glass mt-16 grid grid-cols-2 gap-6 rounded-2xl p-6 sm:grid-cols-4 sm:p-8"
        >
          {heroStats.map((stat) => (
            <div key={stat.id} className="text-center sm:text-left">
              <p className="font-display text-3xl font-semibold text-brick-dark sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ink/50">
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
