"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { galleryImages } from "@/lib/data";

const spans = [
  "sm:row-span-2",
  "",
  "",
  "sm:row-span-2",
  "",
  ""
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="section-padding mx-auto max-w-content">
      <SectionHeading
        eyebrow="Inside Lotus Hospital"
        title="A closer look at our facility"
        align="center"
      />

      <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-3">
        {galleryImages.map((image, i) => (
          <motion.button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(i)}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
            className={`group relative overflow-hidden rounded-2xl ${spans[i % spans.length]}`}
            aria-label={`Open image: ${image.alt}`}
          >
            <OptimizedImage
              src={`https://images.unsplash.com/photo-${
                [
                  "1519494026892-80bbd2d6fd0d",
                  "1551076805-e1869033e561",
                  "1579154204601-01588f351e67",
                  "1516549655169-df83a0774514",
                  "1587351021355-a479a299d2f9",
                  "1538108149393-fbbd81895907"
                ][i % 6]
              }?q=80&w=900&auto=format&fit=crop`}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              wrapperClassName="absolute inset-0"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-brick-dark/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brick-dark/90 p-6 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-[4/3] w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <OptimizedImage
                src={`https://images.unsplash.com/photo-${
                  [
                    "1519494026892-80bbd2d6fd0d",
                    "1551076805-e1869033e561",
                    "1579154204601-01588f351e67",
                    "1516549655169-df83a0774514",
                    "1587351021355-a479a299d2f9",
                    "1538108149393-fbbd81895907"
                  ][activeIndex % 6]
                }?q=80&w=1600&auto=format&fit=crop`}
                alt={galleryImages[activeIndex].alt}
                fill
                sizes="90vw"
                className="rounded-2xl object-cover"
                wrapperClassName="absolute inset-0 rounded-2xl"
              />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close preview"
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
