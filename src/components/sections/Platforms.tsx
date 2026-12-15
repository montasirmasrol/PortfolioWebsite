"use client";

import { motion } from "framer-motion";
import { codingPlatforms } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon, type SocialPlatform } from "@/components/icons/SocialIcons";

const platformIconMap: Record<string, SocialPlatform> = {
  LeetCode: "LeetCode",
  Codeforces: "Codeforces",
  HackerRank: "HackerRank",
};

const platformStyles: Record<
  string,
  { container: string; icon: string; stat: string }
> = {
  HackerRank: {
    container:
      "border-[#00EA64]/50 bg-[#00EA64]/10 group-hover:border-[#00EA64] group-hover:bg-[#00EA64]/20 dark:border-[#00EA64]/60 dark:bg-[#00EA64]/15",
    icon: "text-[#00B853] dark:text-[#00EA64]",
    stat: "text-[#00B853] dark:text-[#00EA64]",
  },
  LeetCode: {
    container:
      "border-[#FFA116]/50 bg-[#FFA116]/10 group-hover:border-[#FFA116] group-hover:bg-[#FFA116]/20 dark:border-[#FFA116]/60 dark:bg-[#FFA116]/15",
    icon: "text-[#E8940A] dark:text-[#FFA116]",
    stat: "text-[#E8940A] dark:text-[#FFA116]",
  },
  Codeforces: {
    container:
      "border-[#1890FF]/50 bg-[#1890FF]/10 group-hover:border-[#1890FF] group-hover:bg-[#1890FF]/20 dark:border-[#1890FF]/60 dark:bg-[#1890FF]/15",
    icon: "text-[#1478D7] dark:text-[#1890FF]",
    stat: "text-[#1478D7] dark:text-[#1890FF]",
  },
};

export function Platforms() {
  return (
    <section
      id="platforms"
      className="section-padding bg-white dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Coding Profiles"
          title="Problem Solving Platforms"
          description="Active on HackerRank, LeetCode, and Codeforces for skill verification, algorithmic practice, and competitive programming."
        />

        <div className="grid gap-6 sm:grid-cols-3">
          {codingPlatforms.map((platform, i) => {
            const styles = platformStyles[platform.name];

            return (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass group rounded-2xl p-6 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <div
                  className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl border transition-colors ${styles.container}`}
                >
                  <SocialIcon
                    platform={platformIconMap[platform.name]}
                    className={`h-8 w-8 ${styles.icon}`}
                  />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {platform.name}
                </h3>
                <p
                  className={`mt-1 text-xs font-medium uppercase tracking-wide ${styles.stat}`}
                >
                  {platform.stat}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {platform.description}
                </p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
