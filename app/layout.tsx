import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import { Play, Terminal, Plus, ShieldCheck, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'HireFlow | The Full-Stack AI Recruiting Agency',
  description: 'An autonomous agent-run recruiting firm for startups. Sources candidates via Crustdata, scores with LLMs, drafts personalized outreach, with human judgment in the loop.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#07080d] text-zinc-100 flex flex-col antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2.5 group">
                <span className="h-8 w-8 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white font-extrabold text-sm shadow-[0_0_15px_rgba(139,92,246,0.4)] group-hover:scale-105 transition-transform">
                  HF
                </span>
                <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  HireFlow
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-950/80 border border-violet-500/40 text-violet-300">
                  AI Firm
                </span>
              </Link>

              <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-zinc-400">
                <Link href="/" className="hover:text-white transition-colors">
                  Architecture
                </Link>
                <Link href="/demo" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 text-cyan-400">
                  <Play className="h-3 w-3 fill-cyan-400" />
                  Live Demo
                </Link>
                <Link href="/dashboard" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" />
                  Pipeline Dashboard
                </Link>
                <Link href="/brief" className="hover:text-white transition-colors">
                  Job Brief Intake
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/demo"
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-md shadow-violet-900/30 flex items-center gap-1.5 transition-all transform hover:-translate-y-0.5"
              >
                <Play className="h-3 w-3 fill-white" />
                <span>Run Live Demo</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}
