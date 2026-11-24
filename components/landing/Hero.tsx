'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Sparkles, ArrowRight, ShieldCheck, Zap, Terminal } from 'lucide-react';
import { NetworkCanvas } from '@/components/animations/NetworkCanvas';
import { CountUpNumber } from '@/components/animations/CountUpNumber';

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
      {/* Background talent network canvas */}
      <NetworkCanvas />

      {/* Atmospheric radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-radial from-violet-600/20 via-cyan-500/10 to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-medium bg-gradient-to-r from-violet-950/60 to-cyan-950/60 border border-violet-500/30 text-cyan-300 shadow-[0_0_20px_rgba(139,92,246,0.2)] mb-8"
        >
          <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-spin" />
          <span>HOMINGO HACKATHON: THE FULL-STACK AI FIRM</span>
          <span className="text-zinc-500">•</span>
          <span className="text-violet-300">Crustdata + n8n Powered</span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6"
        >
          The recruiting firm that{' '}
          <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
            never sleeps.
          </span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-300 leading-relaxed mb-10"
        >
          Submit a job brief. HireFlow’s autonomous agents source talent on Crustdata, 
          enrich work histories, score candidates with evidence-based reasoning, and run follow-ups.
          <strong className="text-white font-medium"> Humans only step in on the critical judgment approvals.</strong>
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/demo"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 group"
          >
            <Play className="h-4 w-4 fill-white transition-transform group-hover:scale-110" />
            <span>Run Live Demo (One-Click)</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 hover:text-white font-semibold text-sm border border-white/10 transition-all flex items-center justify-center gap-2"
          >
            <Terminal className="h-4 w-4 text-cyan-400" />
            <span>View Pipeline Dashboard</span>
          </Link>
        </motion.div>

        {/* Live Counters */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {[
            { label: "Profiles Sourced", value: 112, suffix: "+", sub: "Crustdata verified" },
            { label: "Avg Match Score", value: 92, suffix: "/100", sub: "Evidence-based AI" },
            { label: "Recruiter Cost Saved", value: 28500, prefix: "$", sub: "Per engineering hire" },
            { label: "Turnaround Time", value: 48, suffix: " hrs", sub: "Vs 45-day traditional" }
          ].map((stat, i) => (
            <div 
              key={i} 
              className="rounded-xl border border-white/10 bg-black/40 backdrop-blur-md p-4 text-center hover:border-violet-500/30 transition-all"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">
                <CountUpNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="text-xs font-semibold text-zinc-300 mt-1">{stat.label}</div>
              <div className="text-[10px] text-zinc-500 mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
