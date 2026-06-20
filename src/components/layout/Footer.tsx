import { Mail } from "lucide-react";
import { personal, socialLinks, navLinks } from "@/data/portfolio";
import { SocialIcon, type SocialPlatform } from "@/components/icons/SocialIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              {personal.name}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {personal.location}
            </p>
            <a
              href={`mailto:${personal.email}`}
              className="mt-3 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-brand-600 dark:hover:text-brand-400"
            >
              <Mail className="h-4 w-4" />
              {personal.email}
            </a>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Quick Links
            </p>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-500 transition-colors hover:text-brand-600 dark:hover:text-brand-400"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Connect
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    link.url.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:hover:text-brand-400"
                >
                  <SocialIcon
                    platform={link.name as SocialPlatform}
                    className="h-5 w-5"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-slate-200 pt-8 text-center text-sm text-slate-500 dark:border-slate-800">
          © {year} {personal.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
