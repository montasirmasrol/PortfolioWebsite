"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { personal } from "@/data/portfolio";

interface AvatarProps {
  size?: "md" | "lg";
  className?: string;
}

const sizeMap = {
  md: { container: "h-24 w-24", image: 96, ring: "ring-4" },
  lg: { container: "h-36 w-36 sm:h-40 sm:w-40", image: 160, ring: "ring-4" },
};

export function Avatar({ size = "lg", className = "" }: AvatarProps) {
  const { container, image, ring } = sizeMap[size];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      <div
        className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-brand-500 via-violet-500 to-cyan-500 opacity-75 blur-sm dark:opacity-80"
        aria-hidden
      />
      <div
        className={`${container} ${ring} relative overflow-hidden rounded-full bg-slate-200 shadow-2xl shadow-brand-500/25 ring-white dark:bg-slate-800 dark:ring-slate-950`}
      >
        <Image
          src={personal.avatarUrl}
          alt={`${personal.name} profile photo`}
          width={image}
          height={image}
          priority
          className="h-full w-full object-cover object-top"
        />
      </div>
      <span
        className="absolute bottom-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-emerald-500 shadow-sm dark:border-slate-950"
        title="Available & Active"
        aria-hidden
      >
        <span className="h-2 w-2 animate-ping rounded-full bg-white/80" />
      </span>
    </motion.div>
  );
}
