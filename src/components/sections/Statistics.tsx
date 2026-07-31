"use client";

import { motion } from "framer-motion";
import Counter from "@/components/ui/Counter";
import { statistics } from "@/lib/data";

export default function Statistics() {
  return (
    <section className="relative overflow-hidden bg-brick-dark py-20">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #C8A97E 0, transparent 45%), radial-gradient(circle at 80% 60%, #C8A97E 0, transparent 45%)"
        }}
      />
      <div className="relative mx-auto grid max-w-content grid-cols-2 gap-8 px-6 sm:px-10 lg:grid-cols-4 lg:px-16">
        {statistics.map((stat, i) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="text-center"
          >
            <p className="font-display text-4xl font-semibold text-white sm:text-5xl">
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.id === "rating" ? 1 : 0}
              />
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/50">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
