"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          description="Academic journey from secondary education through a Bachelor of Science in Computer Science at BRAC University."
        />

        <div className="mx-auto grid max-w-2xl gap-6">
          {education.map((entry, i) => (
            <motion.article
              key={`${entry.school}-${entry.degree}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8 shadow-sm"
            >
              <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:gap-6 sm:text-left">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                  <GraduationCap className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {entry.degree}
                  </h3>
                  <p className="mt-2 text-lg font-medium text-brand-600 dark:text-brand-400">
                    {entry.school}
                  </p>
                  {entry.group && (
                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                      Group: {entry.group}
                    </p>
                  )}
                  {entry.period && (
                    <p className="mt-2 text-slate-500 dark:text-slate-400">
                      {entry.period}
                    </p>
                  )}
                  {entry.year && (
                    <p className="mt-2 text-slate-500 dark:text-slate-400">
                      {entry.year}
                    </p>
                  )}
                  {entry.location && (
                    <p className="text-slate-500 dark:text-slate-400">
                      {entry.location}
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
