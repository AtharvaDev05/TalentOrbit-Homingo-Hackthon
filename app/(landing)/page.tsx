import React from 'react';
import { Hero } from '@/components/landing/Hero';
import { GlowingPipeline } from '@/components/animations/GlowingPipeline';
import { RecruiterComparison } from '@/components/landing/RecruiterComparison';
import { Footer } from '@/components/landing/Footer';
import Link from 'next/link';
import { Play, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#07080d] text-zinc-100 overflow-hidden">
      {/* 1. Hero Section with Network Canvas, Counters, and Call to Actions */}
      <Hero />

      {/* 2. Interactive Pipeline Section: Line that draws itself down the page */}
      <section className="relative py-16 border-t border-white/5 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center px-4 mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-violet-950/80 text-violet-300 border border-violet-500/40 mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            END-TO-END AUTONOMOUS ARCHITECTURE
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            The Autonomous Recruiting Pipeline
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mt-3">
            Scroll down to watch the autonomous line draw itself. Every recruiting step is executed by dedicated agents—halting only when human judgment is needed.
          </p>
        </div>

        {/* Vertical Glowing Pipeline with 7 stages */}
        <GlowingPipeline />
      </section>

      {/* 3. Recruiter Comparison Section */}
      <RecruiterComparison />

      {/* 4. Pre-Footer Call-to-Action banner */}
      <section className="py-20 px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto p-10 rounded-3xl border border-violet-500/30 bg-gradient-to-tr from-violet-950/40 via-black to-cyan-950/30 shadow-[0_0_50px_rgba(139,92,246,0.2)]">
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Ready to hire top engineering talent on autopilot?
          </h3>
          <p className="text-zinc-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Experience the full-stack AI recruiting firm in action with our pre-loaded interactive demo brief.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/demo"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-cyan-950/50 flex items-center gap-2 group transition-all"
            >
              <Play className="h-4 w-4 fill-white" />
              <span>Launch 3-Minute Live Demo</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/dashboard"
              className="px-6 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white font-semibold text-sm border border-white/10 transition-all"
            >
              Browse Pipeline Shortlist
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Footer with privacy & Crustdata notice */}
      <Footer />
    </div>
  );
}
