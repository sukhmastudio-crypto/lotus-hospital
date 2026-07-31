"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Flower2 } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "px-3 pt-3 sm:px-6 sm:pt-4" : "px-0 pt-0"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-content items-center justify-between transition-all duration-500",
          scrolled
            ? "glass rounded-full px-5 py-3 shadow-glass"
            : "bg-transparent px-6 py-6 sm:px-10"
        )}
      >
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-xl font-semibold tracking-wide"
        >
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
              scrolled ? "bg-brick text-white" : "bg-white/15 text-white backdrop-blur-sm"
            )}
          >
            <Flower2 size={18} strokeWidth={1.75} />
          </span>
          <span className={cn(scrolled ? "text-brick-dark" : "text-white")}>
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-wide transition-colors",
                scrolled
                  ? "text-ink/70 hover:text-brick"
                  : "text-white/85 hover:text-white"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className={cn(
            "hidden rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 lg:inline-flex",
            scrolled
              ? "bg-brick text-white hover:bg-brick-dark"
              : "border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
          )}
        >
          Book Appointment
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full lg:hidden",
            scrolled ? "text-brick-dark" : "text-white"
          )}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="glass mx-3 mt-2 rounded-3xl p-6 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-ink/80 transition-colors hover:bg-brick/5 hover:text-brick"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary mt-3 justify-center"
              >
                Book Appointment
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
