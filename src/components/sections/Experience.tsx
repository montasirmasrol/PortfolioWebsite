"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          description="Applying machine learning, LLM integration, and full-stack engineering to build AI-powered SaaS and in-house software products."
        />

        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-6 before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-brand-500 before:via-brand-300/60 before:to-transparent md:before:block">
          {experience.map((job, i) => (
            <motion.article
              key={`${job.company}-${job.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass group relative rounded-2xl p-6 shadow-sm transition-all hover:border-brand-300/80 hover:shadow-md dark:hover:border-brand-700/80 sm:p-8 md:ml-14"
            >
              <span
                className="absolute -left-[3.35rem] top-9 hidden h-4 w-4 items-center justify-center rounded-full border-2 border-brand-500 bg-white dark:bg-slate-950 md:flex"
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              </span>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {job.role}
                      </h3>
                      {job.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:ring-emerald-800/70">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-base font-semibold text-brand-600 dark:text-brand-400">
                      {job.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500 dark:text-slate-400 sm:flex-col sm:items-end sm:text-right">
                  <p className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                    <Calendar className="h-4 w-4 text-brand-500" />
                    {job.period}
                  </p>
                  <p className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    {job.location}
                  </p>
                </div>
              </div>

              {job.tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-brand-200/70 bg-brand-50/70 px-2.5 py-1 text-xs font-medium text-brand-700 dark:border-brand-800/60 dark:bg-brand-950/60 dark:text-brand-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <ul className="mt-5 space-y-3 border-t border-slate-200/70 pt-5 dark:border-slate-800/70">
                {job.bullets.map((bullet) => (
                  <li
                    key={bullet.slice(0, 48)}
                    className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
