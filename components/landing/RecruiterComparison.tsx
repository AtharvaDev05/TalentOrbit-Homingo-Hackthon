'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Zap, Clock, DollarSign, Brain, Users } from 'lucide-react';

export function RecruiterComparison() {
  const comparisons = [
    {
      metric: "Agency Commission Fee",
      traditional: "$25,000 – $40,000 (25% base)",
      traditionalBar: 90,
      hireflow: "Flat $499 / hire (or SaaS)",
      hireflowBar: 10,
      hireflowWins: true,
      icon: DollarSign,
      note: "Save 95%+ of typical headhunter placement fees."
    },
    {
      metric: "Time to First Shortlist",
      traditional: "21 – 45 days",
      traditionalBar: 85,
      hireflow: "48 hours autonomous",
      hireflowBar: 15,
      hireflowWins: true,
      icon: Clock,
      note: "Crustdata real-time search processes 100+ profiles in seconds."
    },
    {
      metric: "Outreach Personalization",
      traditional: "Generic LinkedIn InMail spam",
      traditionalBar: 30,
      hireflow: "Deep engineer-to-engineer hooks",
      hireflowBar: 95,
      hireflowWins: true,
      icon: Brain,
      note: "LLM analyzes actual repos, tech stacks, and company funding momentum."
    },
    {
      metric: "Human Effort Required",
      traditional: "15+ hours vetting resume stacks",
      traditionalBar: 80,
      hireflow: "10 minutes (One-tap Judgment Gate)",
      hireflowBar: 12,
      hireflowWins: true,
      icon: Users,
      note: "Humans only review the final shortlist & approve outreach batch."
    }
  ];

  return (
    <section className="py-24 px-4 max-w-5xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-cyan-950/60 text-cyan-300 border border-cyan-500/30 mb-3">
          <Zap className="h-3.5 w-3.5" />
          UNIT ECONOMICS & SPEED COMPARISON
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Traditional Agency vs.{' '}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            HireFlow
          </span>
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mt-3">
          See why tech startups are replacing legacy staffing agencies with autonomous, full-stack AI firms.
        </p>
      </div>

      <div className="space-y-6">
        {comparisons.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md p-6 shadow-xl hover:border-violet-500/30 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{c.metric}</h3>
                  <div className="text-xs text-zinc-400">{c.note}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Traditional Agency side */}
                <div className="p-3.5 rounded-xl bg-zinc-950/60 border border-red-500/10">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-zinc-400 font-medium flex items-center gap-1.5">
                      <X className="h-3.5 w-3.5 text-red-400" /> Traditional Headhunter
                    </span>
                    <span className="text-red-300 font-semibold">{c.traditional}</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${c.traditionalBar}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-red-500/40 rounded-full"
                    />
                  </div>
                </div>

                {/* HireFlow AI Firm side */}
                <div className="p-3.5 rounded-xl bg-violet-950/20 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-cyan-300 font-medium flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-cyan-400" /> HireFlow Autonomous
                    </span>
                    <span className="text-emerald-400 font-bold">{c.hireflow}</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${c.hireflowBar}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
