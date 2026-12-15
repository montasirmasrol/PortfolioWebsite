"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certificates } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certificates() {
  return (
    <section id="certificates" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified Credentials"
          description="Industry-recognized certifications in AI & LLMs, software engineering, REST APIs, SQL, problem solving, and modern web technologies."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => (
            <motion.a
              key={`${cert.title}-${cert.issuer}`}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -3 }}
              className="group glass flex flex-col rounded-2xl p-5 shadow-sm transition-all hover:border-brand-300/70 hover:shadow-md dark:hover:border-brand-700/70"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
                  <Award className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                  {cert.category}
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                {cert.issuer}
              </p>
              <div className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold text-brand-600 dark:text-brand-400">
                <span>Verify credential</span>
                <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
