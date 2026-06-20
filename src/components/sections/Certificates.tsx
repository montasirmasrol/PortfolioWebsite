"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certificates } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certificates() {
  return (
    <section
      id="certificates"
      className="section-padding bg-white dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified Credentials"
          description="Industry-recognized certifications in software engineering, REST APIs, SQL, problem solving, and modern web technologies."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => (
            <motion.a
              key={`${cert.title}-${cert.issuer}`}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group glass flex flex-col rounded-2xl p-6 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
                {cert.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {cert.issuer}
              </p>
              <p className="mt-2 inline-flex w-fit rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                {cert.category}
              </p>
              <div className="mt-auto flex items-center gap-2 pt-4 text-sm font-medium text-brand-600 dark:text-brand-400">
                <span>Verify certificate</span>
                <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
