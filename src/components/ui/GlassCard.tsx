"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  glow?: boolean;
}

export default function GlassCard({
  children,
  className,
  delay = 0,
  glow = true
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.015 }}
      className={cn(
  "group relative overflow-hidden rounded-[30px] border border-white/25 bg-white/75 p-8 shadow-2xl backdrop-blur-glass transition-all duration-500 hover:-translate-y-3 hover:border-gold/40 hover:shadow-[0_20px_60px_rgba(35,20,18,0.18)]",
  glow && "",
  className
)}
    >
      {glow && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(400px circle at 50% 0%, rgba(212,175,55,0.12), transparent 70%)"
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
