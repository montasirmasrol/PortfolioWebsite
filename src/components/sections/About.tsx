"use client";

import { motion } from "framer-motion";
import { personal } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="section-padding bg-white dark:bg-slate-900/50">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="Who I Am"
          description="A Computer Science graduate combining full-stack development, mobile app development, and professional business experience."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass space-y-5 rounded-2xl p-8 shadow-sm"
          >
            {personal.bio.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-lg leading-relaxed text-slate-600 dark:text-slate-400"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-8 shadow-sm"
          >
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
              Core Interests
            </h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {personal.interests.map((interest, i) => (
                <motion.li
                  key={interest}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-2 rounded-lg bg-brand-50 px-4 py-3 text-sm font-medium text-brand-800 dark:bg-brand-950 dark:text-brand-200"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                  {interest}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
