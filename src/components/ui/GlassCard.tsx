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
      whileHover={{ y: -8 }}
      className={cn(
        "group relative rounded-2xl border border-white/50 bg-white/60 p-8 shadow-glass backdrop-blur-glass transition-shadow duration-500",
        glow && "hover:shadow-glass-lg",
        className
      )}
    >
      {glow && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(400px circle at 50% 0%, rgba(200,169,126,0.15), transparent 70%)"
          }}
        />
      )}
      <div className="relative">{children}</div>
    </motion.div>
  );
}
