"use client";

import { motion } from "framer-motion";
import { socialLinks } from "@/data/portfolio";
import { SocialIcon, type SocialPlatform } from "@/components/icons/SocialIcons";

interface SocialLinksProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "h-9 w-9 [&_svg]:h-4 [&_svg]:w-4",
  md: "h-11 w-11 [&_svg]:h-5 [&_svg]:w-5",
  lg: "h-12 w-12 [&_svg]:h-6 [&_svg]:w-6",
};

export function SocialLinks({ size = "md", className = "" }: SocialLinksProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className={`flex flex-wrap gap-3 ${className}`}
    >
      {socialLinks.map((link, i) => (
        <motion.a
          key={link.name}
          href={link.url}
          target={link.url.startsWith("mailto:") ? undefined : "_blank"}
          rel={
            link.url.startsWith("mailto:") ? undefined : "noopener noreferrer"
          }
          aria-label={link.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className={`${sizeClasses[size]} flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-brand-400 hover:bg-brand-50 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-brand-500 dark:hover:bg-brand-950 dark:hover:text-brand-400`}
        >
          <SocialIcon platform={link.name as SocialPlatform} />
        </motion.a>
      ))}
    </motion.div>
  );
}
