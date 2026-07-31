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
        "max-w-2xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      <p className={cn("eyebrow", light && "text-gold")}>{eyebrow}</p>
      <h2
        className={cn(
          "gold-underline mt-4 inline-block text-4xl font-medium leading-[1.15] sm:text-5xl",
          light ? "text-white" : "text-brick-dark",
          align === "center" && "after:left-1/2 after:-translate-x-1/2"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-6 text-base leading-relaxed",
            light ? "text-white/70" : "text-ink/60"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
