"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section className="section-padding relative overflow-hidden bg-gradient-to-b from-[#fffdfb] via-white to-[#f8f4ef]">
      <div className="mx-auto grid max-w-content gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Good to Know"
          title="Frequently asked questions"
          description="Can't find what you're looking for? Reach out and our front desk will help directly."
        />

        <div className="space-y-5">
          {faqs.map((faq) => {
            const isOpen = open === faq.id;
            return (
              <div
  key={faq.id}
  className="overflow-hidden rounded-[28px] border border-white/20 bg-white/70 shadow-[0_15px_45px_rgba(28,18,15,0.08)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_20px_60px_rgba(28,18,15,0.12)]"
>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="flex w-full items-center justify-between gap-5 px-7 py-6 text-left"
                >
                  <span className="text-xl font-semibold tracking-tight text-brick-dark">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
  "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-brick/10 text-brick transition-all duration-300",
  isOpen && "rotate-45 bg-gradient-to-br from-brick to-brick-dark text-white shadow-lg"
)}
                  >
                    <Plus size={16} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-7 pb-7 text-[15px] leading-7 text-ink/70">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
