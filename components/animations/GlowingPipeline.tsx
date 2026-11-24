'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { 
  FileText, 
  Search, 
  Sparkles, 
  UserCheck, 
  Mail, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  BrainCircuit,
  Database
} from 'lucide-react';

interface Stage {
  id: number;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  icon: any;
  gradient: string;
  mockUi: React.ReactNode;
}

export function GlowingPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState<number>(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001
  });

  const stages: Stage[] = [
    {
      id: 1,
      title: "Intake & Specification",
      badge: "Stage 01 • Autonomous",
      tagline: "Founder Brief → Machine-Executable Search Spec",
      description: "Drop in a conversational brief or job description. Our Brief Parser extracts hard skills, seniority levels, target and anti-target companies, and work culture expectations in seconds.",
      icon: FileText,
      gradient: "from-violet-500 to-indigo-500",
      mockUi: (
        <div className="rounded-xl border border-violet-500/30 bg-black/60 p-4 backdrop-blur-md shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3 text-xs">
            <span className="text-violet-400 font-mono flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-violet-400 animate-ping" />
              brief_parser.agent
            </span>
            <span className="text-emerald-400 font-mono text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">PARSED 100%</span>
          </div>
          <p className="text-xs text-zinc-300 italic mb-3">
            &ldquo;We need a founding full stack AI engineer in SF or remote who knows Next.js & agent frameworks...&rdquo;
          </p>
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="rounded bg-violet-950/30 p-2 border border-violet-500/20">
              <div className="text-zinc-400 text-[10px]">TARGET TITLES</div>
              <div className="text-violet-300 font-semibold mt-0.5">Founding AI Eng, Staff Eng</div>
            </div>
            <div className="rounded bg-cyan-950/30 p-2 border border-cyan-500/20">
              <div className="text-zinc-400 text-[10px]">CORE STACK</div>
              <div className="text-cyan-300 font-semibold mt-0.5">Next.js, TS, n8n, Python</div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "Real-Time Sourcing",
      badge: "Stage 02 • Autonomous",
      tagline: "Live Crustdata API Discovery + Signals",
      description: "Queries Crustdata's live database of 1B+ professional profiles. Gathers employment history, tenure, tech stack footprint, and matches hiring company funding & growth velocity.",
      icon: Search,
      gradient: "from-indigo-500 to-blue-500",
      mockUi: (
        <div className="rounded-xl border border-indigo-500/30 bg-black/60 p-4 backdrop-blur-md shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3 text-xs">
            <span className="text-indigo-400 font-mono flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5" />
              crustdata_sourcing.api
            </span>
            <span className="text-cyan-400 font-mono text-[10px]">112 PROFILES DISCOVERED</span>
          </div>
          <div className="space-y-2">
            {[
              { name: "Elena Rostova", role: "Principal Architect", comp: "AgentCraft Systems", tag: "Ex-Scale AI" },
              { name: "Marcus Vance", role: "Staff AI Engineer", comp: "HyperScale", tag: "Next.js Core" },
            ].map((p, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-white/5 border border-white/5 text-xs">
                <div>
                  <div className="text-white font-medium">{p.name}</div>
                  <div className="text-zinc-400 text-[10px]">{p.role} • {p.comp}</div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-900/50 text-indigo-300 border border-indigo-500/30">
                  {p.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Evidence-Based Scoring",
      badge: "Stage 03 • Autonomous",
      tagline: "LLM Candidate Analysis & Risk Auditing",
      description: "Scores every profile from 0 to 100 based on true technical leverage. Generates an evidence-backed rationale, tenure stability metrics, and potential candidate hesitation concerns.",
      icon: Sparkles,
      gradient: "from-blue-500 to-cyan-500",
      mockUi: (
        <div className="rounded-xl border border-cyan-500/30 bg-black/60 p-4 backdrop-blur-md shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2 text-xs">
            <span className="text-cyan-400 font-mono flex items-center gap-1.5">
              <BrainCircuit className="h-3.5 w-3.5" />
              scoring_agent.eval
            </span>
            <div className="flex items-center gap-1 text-emerald-400 font-bold font-mono text-sm">
              <span className="text-xl">96</span>/100
            </div>
          </div>
          <div className="text-[11px] text-zinc-300 mb-2">
            <span className="text-emerald-400 font-semibold">Evidence:</span> Built enterprise multi-agent workflows at Scale AI and core billing UI at Stripe.
          </div>
          <div className="p-2 rounded bg-amber-950/30 border border-amber-500/20 text-[10px] text-amber-300">
            ⚠️ <strong>Concern flag:</strong> 18 months tenure at current startup. Assess readiness to transition before offer stage.
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "Human Approval Gate",
      badge: "Stage 04 • Human Judgment",
      tagline: "The Full-Stack AI Firm: Humans on High-Stakes Decisions",
      description: "HireFlow halts and requests human judgment. Review the top ranked candidates in the web dashboard or click one-tap Approve/Reject action buttons straight in Slack or Telegram.",
      icon: UserCheck,
      gradient: "from-cyan-500 to-teal-400",
      mockUi: (
        <div className="rounded-xl border border-amber-500/40 bg-black/70 p-4 backdrop-blur-md shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-amber-500/20 text-amber-300 border-b border-l border-amber-500/30 text-[9px] font-mono px-2 py-0.5 rounded-bl">
            HUMAN JUDGMENT STEP
          </div>
          <div className="text-xs font-semibold text-white mb-1 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            Slack / Telegram Approval Request
          </div>
          <p className="text-[11px] text-zinc-400 mb-3">
            Top 5 shortlisted candidates ready for founder review. Approve first batch outreach?
          </p>
          <div className="flex items-center gap-2">
            <button className="flex-1 py-1.5 px-3 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs shadow-lg shadow-emerald-900/30">
              Approve Shortlist (5)
            </button>
            <button className="py-1.5 px-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs border border-white/10">
              Edit Spec
            </button>
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: "Hyper-Personalized Outreach",
      badge: "Stage 05 • Autonomous",
      tagline: "Engineer-to-Engineer Drafting (Demo Safe)",
      description: "Drafts tailored, compelling outreach that cites the engineer's specific open source contributions and projects, combined with your startup's recent funding and growth signals.",
      icon: Mail,
      gradient: "from-teal-400 to-emerald-400",
      mockUi: (
        <div className="rounded-xl border border-teal-500/30 bg-black/60 p-4 backdrop-blur-md shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2 text-xs">
            <span className="text-teal-400 font-mono">outreach_agent.draft</span>
            <span className="text-[10px] bg-cyan-950/70 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded font-mono">
              DEMO SAFE ON
            </span>
          </div>
          <div className="text-[11px] text-zinc-300 font-mono space-y-1">
            <div className="text-zinc-500">Subject: Building AI agents at Nexus / Elena x Nexus</div>
            <p className="text-zinc-400 text-[10px] leading-relaxed pt-1">
              &ldquo;Elena, saw your multi-agent architecture work at AgentCraft—impressed by your low-latency orchestration. We just closed our Series A with Founders Fund...&rdquo;
            </p>
          </div>
        </div>
      )
    },
    {
      id: 6,
      title: "Intelligent Follow-Up",
      badge: "Stage 06 • Autonomous",
      tagline: "n8n Wait Node & State Engine",
      description: "Monitors candidate responses automatically. If no response occurs in 72 hours, a polite, contextual bump is dispatched without human intervention.",
      icon: Clock,
      gradient: "from-emerald-400 to-teal-500",
      mockUi: (
        <div className="rounded-xl border border-emerald-500/30 bg-black/60 p-4 backdrop-blur-md shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2 text-xs">
            <span className="text-emerald-400 font-mono">n8n.wait_node(72h)</span>
            <span className="text-emerald-300 font-mono text-[10px]">STATE: SENT</span>
          </div>
          <div className="flex items-center gap-3 py-1">
            <div className="h-8 w-8 rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-mono text-xs">
              3d
            </div>
            <div className="text-[11px] text-zinc-300">
              <div className="font-medium text-white">Auto-Follow-up Scheduled</div>
              <div className="text-zinc-400 text-[10px]">Triggers bump email if no candidate response by Thursday 10:00 AM</div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 7,
      title: "Shortlist Delivered",
      badge: "Stage 07 • Outcome",
      tagline: "Warm, Interested Candidates on Founder Calendars",
      description: "Delivers vetted, interested talent directly to your interview pipeline. Complete transcripts, reasoning records, and recruiter-grade compensation benchmarks included.",
      icon: CheckCircle2,
      gradient: "from-cyan-400 to-violet-500",
      mockUi: (
        <div className="rounded-xl border border-violet-500/40 bg-gradient-to-br from-violet-950/40 to-cyan-950/30 p-4 backdrop-blur-md shadow-2xl text-center">
          <div className="inline-flex h-10 w-10 rounded-full bg-emerald-500/20 text-emerald-400 items-center justify-center mb-2 border border-emerald-500/30">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="text-xs font-bold text-white">3 Qualified Founder Chats Booked</div>
          <p className="text-[10px] text-zinc-400 mt-1">Average time from brief to booked conversation: 48 hours.</p>
          <div className="mt-3 text-xs font-mono text-cyan-300 font-semibold">
            Save $25k+ Headhunter Fees • Zero Busywork
          </div>
        </div>
      )
    }
  ];

  return (
    <div ref={containerRef} className="relative py-20 px-4 max-w-6xl mx-auto">
      {/* Central Glowing Pipeline SVG that draws itself on scroll */}
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 -translate-x-1/2 w-8 pointer-events-none z-10 flex flex-col items-center">
        {/* Background track */}
        <div className="absolute top-24 bottom-24 w-[3px] bg-zinc-800/60 rounded-full" />
        
        {/* Animated glowing progressive line */}
        <motion.div 
          style={{ scaleY: smoothProgress, transformOrigin: "top" }}
          className="absolute top-24 bottom-24 w-[3px] bg-gradient-to-b from-violet-500 via-cyan-400 to-emerald-400 shadow-[0_0_15px_#8b5cf6] rounded-full"
        />
      </div>

      <div className="space-y-24 md:space-y-32 pt-12">
        {stages.map((stage, idx) => {
          const isEven = idx % 2 === 0;
          const Icon = stage.icon;

          return (
            <motion.div 
              key={stage.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                isEven ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Central pulsing node */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                <motion.div 
                  whileHover={{ scale: 1.2 }}
                  className={`h-11 w-11 rounded-full bg-black border-2 border-cyan-400/80 shadow-[0_0_20px_rgba(6,182,212,0.6)] flex items-center justify-center text-white`}
                >
                  <Icon className="h-5 w-5 text-cyan-300" />
                </motion.div>
              </div>

              {/* Text content side */}
              <div className="w-full md:w-1/2 pl-14 md:pl-0 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-violet-500/10 text-violet-300 border border-violet-500/30 mb-3">
                  <span>{stage.badge}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-1">
                  {stage.title}
                </h3>
                <h4 className="text-sm font-semibold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent mb-3">
                  {stage.tagline}
                </h4>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                  {stage.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                  <span>Autonomous Phase 0{stage.id}</span>
                  <span>•</span>
                  <span className="text-cyan-400">Next.js & Crustdata Verified</span>
                </div>
              </div>

              {/* Mock UI snippet side */}
              <div className="w-full md:w-1/2 pl-14 md:pl-0">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="w-full max-w-md mx-auto"
                >
                  {stage.mockUi}
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
