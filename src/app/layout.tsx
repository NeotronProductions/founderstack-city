import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Pack PRD on disk (briefing pack); implementation lives in this repo. */
export const PACK_PRD_PATH =
  "/Users/neocarelse/Documents/Hempfinder-Main/Dev/rpg-dashboard/ai-agent-dashaboard/founderstack-city/PRD.md";

export const metadata: Metadata = {
  title: "FounderStack City",
  description:
    "Manifest-driven founder OS demo: roads, dependency engine, and Scout with L3 mocks and L4-ready seams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background text-foreground antialiased font-sans`}
      >
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-black/10 dark:border-white/10">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-foreground/60">
                  Thesis weekend
                </p>
                <h1 className="text-lg font-semibold tracking-tight">
                  FounderStack City
                </h1>
                <p className="mt-1 max-w-xl text-sm text-foreground/75">
                  L3 mocks today; L4 swaps env + adapters without rewriting call
                  sites.
                </p>
              </div>
              <nav className="flex flex-wrap gap-4 text-sm font-medium">
                <Link
                  className="text-foreground underline-offset-4 hover:underline"
                  href="/"
                >
                  Home
                </Link>
                <Link
                  className="text-foreground underline-offset-4 hover:underline"
                  href="/demo"
                >
                  Demo
                </Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
            {children}
          </main>
          <footer className="border-t border-black/10 dark:border-white/10">
            <div className="mx-auto max-w-3xl px-6 py-4 text-xs text-foreground/60">
              <p className="font-medium text-foreground/70">PRD (pack)</p>
              <p className="mt-1 break-all font-mono text-[11px] leading-relaxed">
                {PACK_PRD_PATH}
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
