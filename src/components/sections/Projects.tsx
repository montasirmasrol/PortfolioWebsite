"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  Sparkles,
} from "lucide-react";
import { projects, type ProjectCategory } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "AI & SaaS",
  "Full-Stack",
  "Mobile",
  "Security",
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const featuredProject = filteredProjects.find((p) => p.featured);
  const regularProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="section-padding bg-white dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Projects"
            title="Featured Work"
            description="Structured engineering projects spanning AI-powered SaaS platforms, full-stack web apps, mobile applications, and security systems."
          />

          <div
            className="mb-12 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? "bg-brand-600 text-white shadow-md shadow-brand-500/25"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-brand-700 dark:hover:text-brand-400"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {featuredProject && (
          <motion.article
            key={featuredProject.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="group relative mb-8 overflow-hidden rounded-3xl border border-brand-200/80 bg-gradient-to-br from-brand-50/70 via-white to-cyan-50/50 p-6 shadow-md transition-shadow hover:shadow-xl dark:border-brand-800/60 dark:from-brand-950/50 dark:via-slate-900/90 dark:to-slate-900 sm:p-8 lg:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="flex flex-col lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                    <Sparkles className="h-3.5 w-3.5" />
                    Featured Project
                  </span>
                  <span className="rounded-full border border-brand-200 bg-white/80 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-800 dark:bg-brand-950/70 dark:text-brand-300">
                    {featuredProject.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  {featuredProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-400 sm:text-base">
                  {featuredProject.subtitle}
                </p>

                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {featuredProject.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featuredProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-slate-200/80 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/90 dark:text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  {featuredProject.liveDemo && (
                    <a
                      href={featuredProject.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition-all hover:bg-brand-700 hover:shadow-brand-500/40"
                    >
                      Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href={featuredProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:text-brand-400"
                  >
                    <Github className="h-4 w-4" />
                    Source Code
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-2xl border border-slate-200/70 bg-white/80 p-6 backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-950/60 lg:col-span-5">
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Capabilities & Architecture
                </h4>
                <ul className="space-y-3.5">
                  {featuredProject.highlights.map((item) => (
                    <li
                      key={item.slice(0, 40)}
                      className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {regularProjects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="group glass flex flex-col rounded-2xl p-6 shadow-sm transition-all hover:border-brand-300/70 hover:shadow-lg dark:hover:border-brand-700/70"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                    <FolderGit2 className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {project.category}
                  </span>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <Github className="h-5 w-5" />
                </a>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-brand-600 dark:text-brand-400">
                {project.subtitle}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              <ul className="mt-4 flex-1 space-y-2 border-t border-slate-200/70 pt-4 dark:border-slate-800/70">
                {project.highlights.map((item) => (
                  <li
                    key={item.slice(0, 36)}
                    className="flex gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-800/70">
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3.5 py-2 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100 dark:bg-brand-950/70 dark:text-brand-300 dark:hover:bg-brand-900/70"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-700 dark:hover:text-brand-400"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
