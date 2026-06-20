"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { personal } from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/80"
          : "bg-transparent"
      }`}
    >
      <motion.div className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="max-w-[45%] text-sm font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:max-w-none sm:text-base lg:text-lg"
        >
          <span className="text-gradient">{personal.name}</span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <Navbar />
          <a
            href={personal.resumeUrl}
            download={personal.resumeDownloadName}
            className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-md shadow-brand-500/25 transition-all hover:bg-brand-700 hover:shadow-brand-500/40 sm:px-5 sm:py-3 sm:text-sm"
          >
            RESUME
          </a>
          <ThemeToggle />
        </div>
      </motion.div>
    </motion.header>
  );
}
