"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { personal } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const quickFacts = [
  {
    icon: Briefcase,
    label: "Current Role",
    value: "AI Intern at BIAI",
  },
  {
    icon: GraduationCap,
    label: "Degree",
    value: "B.Sc. in Computer Science, BRAC University",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Dhaka, Bangladesh",
  },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-white dark:bg-slate-900/50">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="Who I Am"
          description="A Computer Science graduate and AI Intern focused on building LLM-powered SaaS products, full-stack web applications, and mobile apps."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass space-y-5 rounded-2xl p-8 shadow-sm lg:col-span-7"
          >
            {personal.bio.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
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
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="glass rounded-2xl p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Snapshot
              </h3>
              <dl className="space-y-4">
                {quickFacts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div key={fact.label} className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {fact.label}
                        </dt>
                        <dd className="text-sm font-semibold text-slate-900 dark:text-white">
                          {fact.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="glass flex-1 rounded-2xl p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Sparkles className="h-4 w-4 text-brand-500" />
                Core Focus Areas
              </h3>
              <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {personal.interests.map((interest, i) => (
                  <motion.li
                    key={interest}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-2.5 rounded-xl border border-brand-200/70 bg-brand-50/70 px-4 py-2.5 text-sm font-medium text-brand-800 dark:border-brand-800/60 dark:bg-brand-950/60 dark:text-brand-200"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                    {interest}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
