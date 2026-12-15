"use client";

import { motion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      className="section-padding bg-white dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          description="Academic journey from secondary education through a Bachelor of Science in Computer Science at BRAC University."
        />

        <div className="relative space-y-5 before:absolute before:bottom-6 before:left-6 before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-brand-500 before:via-brand-300/60 before:to-transparent md:before:block">
          {education.map((entry, i) => (
            <motion.article
              key={`${entry.school}-${entry.degree}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass relative rounded-2xl p-6 shadow-sm transition-shadow hover:shadow-md md:ml-14"
            >
              <span
                className="absolute -left-[3.35rem] top-8 hidden h-4 w-4 items-center justify-center rounded-full border-2 border-brand-500 bg-white dark:bg-slate-950 md:flex"
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              </span>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                      {entry.degree}
                    </h3>
                    <p className="mt-1 font-semibold text-brand-600 dark:text-brand-400">
                      {entry.school}
                    </p>
                    {entry.group && (
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Group: {entry.group}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500 dark:text-slate-400 sm:flex-col sm:items-end sm:text-right">
                  {(entry.period || entry.year) && (
                    <p className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                      <Calendar className="h-4 w-4 text-brand-500" />
                      {entry.period ?? entry.year}
                    </p>
                  )}
                  {entry.location && (
                    <p className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-slate-400" />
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
