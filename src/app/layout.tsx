import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { Analytics } from "@vercel/analytics/next"

// Only the weights the site actually uses. Every extra weight is another
// woff2 that next/font preloads at high priority, competing with the
// render-blocking CSS on a slow mobile connection. 700 is referenced nowhere —
// headings are 600.
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

// Mono is used at 400 (labels, code) and 600 (a handful of headers); 500 is
// referenced nowhere.
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "VeraTracer",
  description:
    "VeraTracer is a checkpoint-based platform for data work. Write workflows in VeraScript, run them locally or in the cloud, and return to any point in the run without recomputing the rest.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LocaleProvider>{children}<Analytics /></LocaleProvider>
      </body>
    </html>
  );
}
