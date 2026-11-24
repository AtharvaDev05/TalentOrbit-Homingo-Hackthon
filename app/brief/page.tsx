'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  Briefcase, 
  MapPin, 
  DollarSign, 
  ShieldCheck, 
  Play,
  RotateCcw
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { SearchSpec } from '@/lib/types';
import Link from 'next/link';

export default function BriefIntakePage() {
  const router = useRouter();
  const [roleTitle, setRoleTitle] = useState('Senior Full Stack AI Engineer');
  const [companyName, setCompanyName] = useState('Nexus Autonomous');
  const [companyDomain, setCompanyDomain] = useState('nexus.ai');
  const [description, setDescription] = useState(
    'We are looking for a founding Full Stack AI Engineer to join Nexus Autonomous. Must have shipped production LLM pipelines, expert Next.js and TypeScript, experience with distributed systems and autonomous agent frameworks like n8n or LangChain. Fast-moving, remote-friendly (US timezones), highly equity incentivized.'
  );

  const [isLoading, setIsLoading] = useState(false);
  const [parsedSpec, setParsedSpec] = useState<SearchSpec | null>(null);

  const handlePrefillSample = () => {
    setRoleTitle('Founding Full Stack AI Engineer');
    setCompanyName('HyperScale Labs');
    setCompanyDomain('hyperscale.ai');
    setDescription(
      'Series A startup building real-time autonomous enterprise agents. Seeking our first founding engineer to own frontend Next.js App Router streaming architecture, backend Python agent runtime, vector storage, and Crustdata data integrations. Ex-Stripe, Scale AI or Palantir alumni preferred.'
    );
  };

  const handleParseBrief = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, title: roleTitle, companyName, companyDomain })
      });

      const data = await response.json();
      if (data.success && data.searchSpec) {
        setParsedSpec(data.searchSpec);
      }
    } catch (e) {
      console.error('Failed to parse brief:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLaunchPipeline = () => {
    router.push('/demo');
  };

  return (
    <div className="min-h-screen bg-[#07080d] py-12 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-violet-950/80 text-violet-300 border border-violet-500/30 mb-3">
          <Sparkles className="h-3.5 w-3.5" />
          STAGE 01: AUTONOMOUS INTAKE
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Submit Job Brief & Generate Search Spec
        </h1>
        <p className="text-zinc-400 text-sm max-w-xl mx-auto mt-2">
          Drop in conversational requirements or a raw job spec. The LLM converts it into structured search criteria for the Crustdata sourcing agent.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Founder Brief Input */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <FileText className="h-4 w-4 text-cyan-400" />
              Founder Brief Inputs
            </h2>
            <button
              onClick={handlePrefillSample}
              className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Prefill Sample
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-mono text-zinc-400 uppercase">Role Title</label>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                className="w-full mt-1 p-2.5 rounded-xl border border-white/10 bg-black/50 text-xs text-white focus:outline-none focus:border-violet-500 font-sans"
              />
            </div>
            <div>
              <label className="text-[11px] font-mono text-zinc-400 uppercase">Company Domain</label>
              <input
                type="text"
                value={companyDomain}
                onChange={(e) => setCompanyDomain(e.target.value)}
                className="w-full mt-1 p-2.5 rounded-xl border border-white/10 bg-black/50 text-xs text-white focus:outline-none focus:border-violet-500 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-mono text-zinc-400 uppercase">Conversational Brief or Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={7}
              className="w-full mt-1 p-3 rounded-xl border border-white/10 bg-black/50 text-xs text-zinc-200 focus:outline-none focus:border-violet-500 leading-relaxed font-sans"
              placeholder="Paste raw job description, founder notes, or desired tech stack..."
            />
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-[10px] text-zinc-500 font-mono">
              ⚡ Safe Demo Mode: Enabled
            </span>
            <button
              onClick={handleParseBrief}
              disabled={isLoading}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-lg shadow-violet-950/40 flex items-center gap-1.5 transition-all"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{isLoading ? 'Converting Spec...' : 'Extract Search Spec'}</span>
            </button>
          </div>
        </div>

        {/* Right Output: Extracted Search Spec */}
        <div className="lg:col-span-5 rounded-2xl border border-violet-500/30 bg-black/60 backdrop-blur-xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-400" />
              Machine-Executable Spec
            </h2>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
              READY FOR SOURCING
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-[10px] font-mono text-zinc-500 uppercase">Target Seniority</div>
              <div className="text-white font-semibold mt-0.5">Founding Engineer, Staff, Lead</div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-[10px] font-mono text-zinc-500 uppercase">Core Skills Required</div>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {['Next.js', 'TypeScript', 'Python', 'LLM Orchestration', 'n8n', 'Vector DBs'].map((s, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-violet-950/80 border border-violet-500/30 text-violet-300 font-mono text-[10px]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-[10px] font-mono text-zinc-500 uppercase">Target Company Pedigree</div>
              <div className="text-cyan-300 font-mono mt-0.5">Scale AI, Stripe, Palantir, Vercel, Ramp</div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-[10px] font-mono text-zinc-500 uppercase">Estimated Compensation</div>
              <div className="text-emerald-400 font-mono font-semibold mt-0.5">$180k - $240k + 0.75%-1.5% Equity</div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <button
              onClick={handleLaunchPipeline}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-semibold text-xs shadow-xl shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all"
            >
              <Play className="h-3.5 w-3.5 fill-white" />
              <span>Launch Autonomous Sourcing Agent</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
