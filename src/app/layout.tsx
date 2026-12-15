import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Montasir Chowdhury Masrol | AI & Full-Stack Developer",
  description:
    "Portfolio of Montasir Chowdhury Masrol — Computer Science graduate, AI Intern at BIAI, and full-stack developer building LLM-powered SaaS products, web applications, and mobile apps.",
  keywords: [
    "Montasir Chowdhury Masrol",
    "portfolio",
    "AI Intern",
    "BIAI",
    "full-stack developer",
    "Next.js",
    "TypeScript",
    "Supabase",
    "OpenAI API",
    "React",
    "Django",
    "Flutter",
    "Python",
    "BRAC University",
  ],
  openGraph: {
    title: "Montasir Chowdhury Masrol | AI & Full-Stack Developer",
    description:
      "Computer Science graduate, AI Intern at BIAI, and full-stack developer based in Dhaka, Bangladesh.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
        <body
        className={`${inter.variable} ${robotoMono.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
