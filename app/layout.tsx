import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abhyudaya Singh — Product Manager Assignment | SD Live",
  description:
    "Written submission for the Product Manager role at Sportsdunia (SD Live): prioritisation, a condensed PRD, a retention diagnosis, a competitor teardown, and sports-domain judgement.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <head>
        {/* If JS never runs, the scroll-reveal wrappers must not hide the content. */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen antialiased">
        <Nav />
        {children}
        <footer className="border-t border-line bg-surface">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-10 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>
              Abhyudaya Singh — written submission for the Product Manager role
              at Sportsdunia (SD Live).
            </p>
            <p className="text-faint">
              <a
                href="mailto:singh.abhyudaya1996@gmail.com"
                className="transition-colors hover:text-accent"
              >
                singh.abhyudaya1996@gmail.com
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
