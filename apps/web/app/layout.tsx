import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { BookOpen, Download, Info } from "lucide-react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ClassAide | Your Intelligent AI Classroom Companion",
  description: "ClassAide is a local-first, privacy-conscious AI companion that acts as an assistant during live online classes for both students and instructors without invasive surveillance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#090d16] text-[#f3f4f6]">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 border-b border-gray-800/40 bg-[#090d16]/75 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between p-4 sm:px-6 lg:px-8">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-teal-500 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Class<span className="bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent">Aide</span>
              </span>
            </Link>

            {/* Nav Menu */}
            <nav className="flex items-center gap-1.5 sm:gap-6">
              <Link
                href="/"
                className="rounded-lg px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="rounded-lg px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 flex items-center gap-1.5"
              >
                <Info className="h-4 w-4 opacity-70" />
                <span className="hidden sm:inline">About</span>
              </Link>
              <Link
                href="/downloads"
                className="rounded-xl bg-gradient-to-r from-indigo-600/90 to-teal-500/90 hover:from-indigo-600 hover:to-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 hover:shadow-indigo-500/10 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-1.5"
              >
                <Download className="h-4 w-4" />
                <span>Get ClassAide</span>
              </Link>
            </nav>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 flex flex-col">{children}</main>

        {/* Footer */}
        <footer className="border-t border-gray-800/40 bg-[#060910] py-8 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600">
                  <BookOpen className="h-4 w-4 text-white" />
                </div>
                <span className="font-display font-bold text-white text-base">
                  Class<span className="text-indigo-400">Aide</span>
                </span>
              </div>
              <p className="text-sm text-gray-500 text-center md:text-left">
                &copy; {new Date().getFullYear()} ClassAide. Built local-first for academic excellence and privacy.
              </p>
              <div className="flex gap-6 text-sm text-gray-400">
                <Link href="/about" className="hover:text-indigo-400 transition-colors">Philosophy</Link>
                <Link href="/downloads" className="hover:text-indigo-400 transition-colors">Downloads</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
