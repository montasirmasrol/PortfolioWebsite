"use client";

import { motion } from "framer-motion";
import { FileText, Linkedin, Mail, MapPin } from "lucide-react";
import { personal } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="Open to full-stack development, mobile app development, and technology-focused opportunities. Let's discuss how I can contribute to your team or project."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass mx-auto max-w-2xl rounded-2xl p-10 text-center shadow-sm"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            {personal.name}
          </h3>

          <div className="mt-6 flex flex-col items-center gap-3 text-slate-600 dark:text-slate-400">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-brand-600 dark:hover:text-brand-400"
            >
              <Mail className="h-5 w-5" />
              {personal.email}
            </a>
            <a
              href={personal.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-brand-600 dark:hover:text-brand-400"
            >
              <Linkedin className="h-5 w-5" />
              Connect on LinkedIn
            </a>
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-brand-600 dark:hover:text-brand-400"
            >
              <FileText className="h-5 w-5" />
              View Resume
            </a>
            <p className="inline-flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              {personal.location}
            </p>
          </div>

          <p className="mt-8 text-sm text-slate-500 dark:text-slate-500">
            Find me on these platforms
          </p>
          <SocialLinks size="lg" className="mt-4 justify-center" />
        </motion.div>
      </div>
    </section>
  );
}
