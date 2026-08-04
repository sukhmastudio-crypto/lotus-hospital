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
        "fixed inset-x-0 top-0 z-50 w-full transition-colors duration-500 ease-out",
        scrolled
          ? "bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="relative">
        <div
          className={cn(
            "mx-auto flex max-w-content items-center justify-between px-6 transition-all duration-300 sm:px-10 lg:px-16",
            scrolled ? "py-4" : "py-6"
          )}
        >
          <Link href="/" className="group flex items-center gap-4">
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full transition-all duration-500 lg:h-14 lg:w-14",
                scrolled
                  ? "bg-gradient-to-br from-brick to-brick-dark text-white shadow-glass-lg"
                  : "border border-white/30 bg-white/10 text-white backdrop-blur-md"
              )}
            >
              <Flower2
                size={22}
                strokeWidth={1.8}
                className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
              />
            </div>

            <div className="leading-tight">
              <h2
                className={cn(
                  "font-display text-lg font-semibold tracking-[0.12em] transition-all duration-300 lg:text-xl",
                  scrolled ? "text-brick-dark" : "text-white"
                )}
              >
                LOTUS
              </h2>
              <p
                className={cn(
                  "text-[10px] uppercase tracking-[0.35em] lg:text-[11px]",
                  scrolled ? "text-gold" : "text-white/70"
                )}
              >
                Premium Healthcare
              </p>
            </div>
          </Link>

          <nav
            className="hidden items-center gap-10 lg:flex xl:gap-12"
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative py-2 text-sm font-medium tracking-[0.06em] transition-colors duration-300",
                  scrolled ? "text-ink/70 hover:text-brick" : "text-white/95 hover:text-gold"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
                    scrolled ? "bg-brick" : "bg-gold"
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <span
              aria-hidden
              className={cn("h-6 w-px", scrolled ? "bg-ink/15" : "bg-white/25")}
            />
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                setTimeout(() => {
                  document.getElementById("fullName")?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });
                  document.getElementById("fullName")?.focus();
                }, 300);
              }}
              className="btn-primary"
            >
              Book Appointment
            </a>
          </div>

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

        <span
          aria-hidden
          className={cn(
            "absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent transition-opacity duration-500",
            scrolled ? "opacity-100" : "opacity-0"
          )}
        />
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
                href="#appointment-form"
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