"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
  "max-w-3xl",
  align === "center" && "mx-auto text-center"
)}
    >
      <p
  className={cn(
    "eyebrow font-semibold tracking-[0.35em]",
    light ? "text-gold" : "text-brick"
  )}
>{eyebrow}</p>
      <h2
        className={cn(
  "gold-underline mt-5 inline-block text-4xl font-semibold tracking-tight leading-[1.08] sm:text-5xl lg:text-6xl",
  light ? "text-white" : "text-brick-dark",
  align === "center" && "after:left-1/2 after:-translate-x-1/2"
)}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-8 max-w-2xl text-lg leading-8",
            light ? "text-white/70" : "text-ink/60"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
