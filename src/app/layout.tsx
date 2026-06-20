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
  title: "Montasir Chowdhury Masrol | Portfolio",
  description:
    "Portfolio of Montasir Chowdhury Masrol — Computer Science graduate, full-stack developer, and AI enthusiast with experience in web development, mobile app development, project management, and problem solving.",
  keywords: [
    "Montasir Chowdhury Masrol",
    "portfolio",
    "full-stack developer",
    "React",
    "Django",
    "Flutter",
    "Python",
    "BRAC University",
  ],
  openGraph: {
    title: "Montasir Chowdhury Masrol | Portfolio",
    description:
      "Computer Science graduate, full-stack developer, and AI enthusiast based in Dhaka, Bangladesh.",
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
