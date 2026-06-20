"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/portfolio";

function NavAnchor({
  link,
  active,
  onClick,
  className,
}: {
  link: (typeof navLinks)[number];
  active: string;
  onClick: () => void;
  className: string;
}) {
  const isActive = !link.external && active === link.href;

  return (
    <a
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={className}
    >
      {link.label}
      {isActive && (
        <motion.span
          layoutId="nav-indicator"
          className="absolute inset-x-1 -bottom-0.5 h-0.5 rounded-full bg-brand-500"
        />
      )}
    </a>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = navLinks
      .filter((l) => !l.external)
      .map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (href: string, external?: boolean) => {
    if (!external) setActive(href);
    setOpen(false);
  };

  return (
    <>
      <nav className="hidden items-center gap-1 lg:flex">
        {navLinks.map((link) => (
          <NavAnchor
            key={link.href}
            link={link}
            active={active}
            onClick={() => handleClick(link.href, link.external)}
            className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              !link.external && active === link.href
                ? "text-brand-600 dark:text-brand-400"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          />
        ))}
      </nav>

      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-300"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-0 right-0 top-full border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xl lg:hidden dark:border-slate-800 dark:bg-slate-950/95"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  onClick={() => handleClick(link.href, link.external)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    !link.external && active === link.href
                      ? "bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
