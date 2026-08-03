"use client";

import { motion } from "framer-motion";
import Counter from "@/components/ui/Counter";
import { statistics } from "@/lib/data";

export default function Statistics() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brick-dark via-[#2b1715] to-[#120807] py-28">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #C8A97E 0, transparent 45%), radial-gradient(circle at 80% 60%, #C8A97E 0, transparent 45%)"
        }}
      />
      <div className="relative mx-auto grid max-w-content grid-cols-2 gap-8 px-6 sm:px-10 lg:grid-cols-4 lg:gap-10 lg:px-16">
        {statistics.map((stat, i) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group rounded-[30px] border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-gold/30 hover:bg-white/10 hover:shadow-[0_20px_60px_rgba(0,0,0,0.30)]"
          >
            <p className="font-display text-5xl font-bold text-gold drop-shadow-lg sm:text-6xl">
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.id === "rating" ? 1 : 0}
              />
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.28em] text-white/70">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
