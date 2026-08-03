"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % testimonials.length);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, paused]);

  const current = testimonials[index];

  return (
    <section
      id="testimonials"
      className="section-padding bg-gradient-to-b from-ivory to-white"
    >
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="Patient Stories"
          title="What families say about our care"
          align="center"
        />

        <div
          className="relative mx-auto mt-14 max-w-2xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="glass min-h-[320px] rounded-[32px] border border-white/40 bg-white/70 p-10 shadow-glass-lg backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl sm:p-14">
            <Quote className="text-gold/90" size={46} strokeWidth={1.2} />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <p className="mt-8 text-[22px] font-light leading-relaxed text-brick-dark sm:text-[30px]">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-8 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-brick-dark">s{current.name}</p>
                    {current.role && (
                      <p className="mt-1 text-sm tracking-wide text-ink/60">{current.role}</p>
                    )}
                  </div>
                  <div className="flex gap-0.5" aria-label={`${current.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < current.rating
                            ? "fill-gold text-gold"
                            : "text-brick/15"
                        }
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brick/15 text-brick transition-colors hover:bg-brick hover:text-white"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-brick" : "w-2 bg-brick/20"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brick/15 text-brick transition-colors hover:bg-brick hover:text-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
