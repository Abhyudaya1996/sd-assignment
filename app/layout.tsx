import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abhyudaya Singh | SD Live Product Manager assignment",
  description:
    "Written submission for the Product Manager role at Sportsdunia (SD Live): prioritisation, a condensed PRD, a retention diagnosis, a competitor teardown, and sports domain judgement.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen antialiased">
        <Sidebar />
        <div className="lg:pl-[248px]">
          {children}
          <footer className="border-t border-line">
            <div className="mx-auto flex w-full max-w-[780px] flex-col gap-1.5 px-5 py-8 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-10">
              <p>
                Abhyudaya Singh, written submission for the Product Manager role
                at Sportsdunia (SD Live).
              </p>
              <a
                href="mailto:singh.abhyudaya1996@gmail.com"
                className="transition-colors hover:text-accent"
              >
                singh.abhyudaya1996@gmail.com
              </a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
