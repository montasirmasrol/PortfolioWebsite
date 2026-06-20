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
  lg: { container: "h-32 w-32 sm:h-36 sm:w-36", image: 144, ring: "ring-[6px]" },
};

export function Avatar({ size = "lg", className = "" }: AvatarProps) {
  const { container, image, ring } = sizeMap[size];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
      className={`relative ${className}`}
    >
      <div
        className={`${container} ${ring} relative overflow-hidden rounded-full shadow-xl shadow-brand-500/30 ring-white dark:ring-slate-900`}
      >
        <Image
          src="/Masrol.png"
          alt={`${personal.name} profile photo`}
          width={image}
          height={image}
          priority
          className="h-full w-full object-cover object-center"
        />
      </div>
      <motion.span
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900"
        aria-hidden
      />
    </motion.div>
  );
}
