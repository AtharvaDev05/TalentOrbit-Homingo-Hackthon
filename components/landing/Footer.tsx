import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Sparkles, Github, Terminal } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/80 backdrop-blur-md py-12 px-4 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="h-6 w-6 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center text-white font-bold text-xs shadow-md">
              HF
            </span>
            <span className="text-lg font-extrabold text-white tracking-tight">HireFlow</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
              v1.0 • Homingo Hackathon
            </span>
          </div>
          <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
            The full-stack AI firm for startup recruiting. Autonomous talent discovery, scoring, and follow-ups with human judgment in the loop.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
          <Link href="/demo" className="hover:text-cyan-300 transition-colors">
            Run Live Demo
          </Link>
          <Link href="/dashboard" className="hover:text-cyan-300 transition-colors">
            Pipeline Dashboard
          </Link>
          <Link href="/brief" className="hover:text-cyan-300 transition-colors">
            Submit Brief
          </Link>
          <a
            href="https://crustdata.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-violet-300 transition-colors"
          >
            Crustdata API
          </a>
        </div>
      </div>

      {/* Mandatory Privacy & Responsible AI Notice */}
      <div className="max-w-6xl mx-auto pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-400 flex-shrink-0" />
          <span>
            <strong>Responsible AI & Privacy Policy:</strong> HireFlow queries candidate and company signals strictly via the official Crustdata API. No private data is scraped. Information is stored solely to evaluate recruitment qualifications and is never sold.
          </span>
        </div>
        <div className="font-mono text-[11px] text-zinc-400 flex-shrink-0">
          Built for Homingo Hackathon 2026
        </div>
      </div>
    </footer>
  );
}
