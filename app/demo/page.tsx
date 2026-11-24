'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  RotateCcw, 
  Sparkles, 
  ShieldCheck, 
  Briefcase, 
  Search, 
  BrainCircuit, 
  UserCheck, 
  Send, 
  Clock,
  CheckCircle2,
  Terminal,
  ExternalLink,
  ChevronRight,
  Flame
} from 'lucide-react';
import { AgentFlowDiagram, AgentNodeState } from '@/components/animations/AgentFlowDiagram';
import { CandidateShortlist } from '@/components/dashboard/CandidateShortlist';
import { OutreachDrawer } from '@/components/dashboard/OutreachDrawer';
import { ActivityLog, Candidate, CompanySignals, JobBrief, OutreachDraft } from '@/lib/types';
import { 
  INITIAL_BRIEF, 
  INITIAL_SIGNALS, 
  getInitialCandidates, 
  INITIAL_ACTIVITY_LOGS 
} from '@/lib/store';
import Link from 'next/link';

export default function DemoPage() {
  const [brief, setBrief] = useState<JobBrief>(INITIAL_BRIEF);
  const [candidates, setCandidates] = useState<Candidate[]>(getInitialCandidates());
  const [logs, setLogs] = useState<ActivityLog[]>(INITIAL_ACTIVITY_LOGS);
  const [demoMode, setDemoMode] = useState<boolean>(true);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [activeStep, setActiveStep] = useState<number>(3); // At human gate by default
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const initialAgents: AgentNodeState[] = [
    { id: 'brief', name: 'Brief Parser', role: 'Spec Extraction', status: 'done', icon: Briefcase, metric: '100% Parsed' },
    { id: 'sourcing', name: 'Sourcing Agent', role: 'Crustdata API', status: 'done', icon: Search, metric: '112 Sourced' },
    { id: 'scoring', name: 'Scoring Agent', role: 'LLM Evaluator', status: 'done', icon: BrainCircuit, metric: '5 Shortlisted' },
    { id: 'approval', name: 'Human Gate', role: 'Founder Judgment', status: 'waiting_approval', icon: UserCheck, metric: 'Action Needed' },
    { id: 'outreach', name: 'Outreach Agent', role: 'Engineer Drafter', status: 'idle', icon: Send, metric: 'Queued' },
    { id: 'followup', name: 'Follow-up Node', role: 'n8n 72h Monitor', status: 'idle', icon: Clock, metric: 'Standing By' }
  ];

  const [agents, setAgents] = useState<AgentNodeState[]>(initialAgents);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Run full simulation from start to finish
  const handleRunSimulation = async () => {
    setIsRunning(true);
    setLogs([]);
    setActiveStep(0);

    // Reset agents to idle
    setAgents(agents.map(a => ({ ...a, status: 'idle' })));

    // Step 0: Brief Intake
    setAgents(prev => prev.map((a, i) => i === 0 ? { ...a, status: 'working' } : a));
    addLog('brief_parser', 'Starting autonomous intake for: ' + brief.title, 'Analyzing technical requirements and target company profile.', 'info');
    await delay(1200);
    setAgents(prev => prev.map((a, i) => i === 0 ? { ...a, status: 'done' } : a));
    addLog('brief_parser', 'Job brief converted into machine-executable search specification', 'Extracted 7 core skills: Next.js, TS, Python, LLMs. Excluded agencies.', 'success');

    // Step 1: Crustdata Sourcing
    setActiveStep(1);
    setAgents(prev => prev.map((a, i) => i === 1 ? { ...a, status: 'working' } : a));
    addLog('sourcing_agent', 'Querying Crustdata API real-time people search (/person)', 'Filters: current role "Engineer", location US/Remote, experience >= 5 yrs.', 'info');
    await delay(1500);
    setAgents(prev => prev.map((a, i) => i === 1 ? { ...a, status: 'done' } : a));
    addLog('sourcing_agent', 'Crustdata returned 112 verified candidate profiles + company signals', 'Retrieved employment trajectories, tenure records, and Series A company momentum.', 'success');

    // Step 2: Scoring & Deduplication
    setActiveStep(2);
    setAgents(prev => prev.map((a, i) => i === 2 ? { ...a, status: 'working' } : a));
    addLog('scoring_agent', 'LLM scoring candidate batch against brief criteria', 'Evaluating systems pedigree, tech stack overlap, and retention stability.', 'info');
    await delay(1400);

    // Refresh candidate scores and reorder
    const freshCandidates = getInitialCandidates();
    setCandidates(freshCandidates);
    setAgents(prev => prev.map((a, i) => i === 2 ? { ...a, status: 'done' } : a));
    addLog('scoring_agent', 'Top 5 candidates scored ≥ 80% with evidence and risk flags', 'Filtered out 107 candidates. Ranked shortlist ready for human review.', 'success');

    // Step 3: Human Approval Gate (Halts for judgment)
    setActiveStep(3);
    setAgents(prev => prev.map((a, i) => i === 3 ? { ...a, status: 'waiting_approval' } : a));
    addLog('approval_gate', 'HUMAN JUDGMENT REQUIRED: Shortlist awaiting founder approval', 'Slack and Telegram notification cards dispatched. Ready for review.', 'action_required');

    setIsRunning(false);
    showToast('✨ Autonomous pipeline completed up to Human Judgment Gate!');
  };

  const addLog = (
    agent: ActivityLog['agent'], 
    message: string, 
    detail: string, 
    level: ActivityLog['level']
  ) => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}-${Math.random()}`,
      timestamp: new Date().toISOString(),
      agent,
      message,
      detail,
      level
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

  // Single Candidate Approval
  const handleApproveCandidate = (cand: Candidate) => {
    setCandidates(prev => prev.map(c => c.id === cand.id ? { ...c, approvalStatus: 'approved', stage: 'approved' } : c));
    addLog('approval_gate', `Human approved candidate: ${cand.name}`, `Founder signed off on shortlist profile. Unlocking outreach drafting.`, 'success');
    showToast(`Approved ${cand.name}! Opening personalized outreach draft...`);
    setSelectedCandidate({ ...cand, approvalStatus: 'approved', stage: 'approved' });
  };

  // Rejection
  const handleRejectCandidate = (cand: Candidate, reason?: string) => {
    setCandidates(prev => prev.map(c => c.id === cand.id ? { ...c, approvalStatus: 'rejected', stage: 'rejected', rejectionReason: reason } : c));
    addLog('approval_gate', `Human rejected candidate: ${cand.name}`, `Reason: ${reason || 'Not a culture/skill fit'}. Pipeline threshold updated.`, 'warning');
    showToast(`Rejected ${cand.name}`);
  };

  // Batch Approve All
  const handleBatchApproveAll = () => {
    setCandidates(prev => prev.map(c => ({ ...c, approvalStatus: 'approved', stage: 'approved' })));
    setAgents(prev => prev.map(a => a.id === 'approval' ? { ...a, status: 'done', metric: 'Approved (5)' } : a.id === 'outreach' ? { ...a, status: 'working', metric: 'Drafting (5)' } : a));
    addLog('approval_gate', 'Batch Human Approval: All 5 candidates approved', 'Founder signed off on full shortlist batch. Dispatching Outreach Agent.', 'success');
    showToast('✅ All candidates approved! Outreach generation initialized.');
  };

  // Send outreach
  const handleSendOutreach = (candidate: Candidate, draft: OutreachDraft) => {
    setCandidates(prev => prev.map(c => c.id === candidate.id ? { ...c, stage: 'contacted', outreachMessage: draft } : c));
    
    // Advance Outreach & Follow-up agents
    setAgents(prev => prev.map(a => 
      a.id === 'outreach' ? { ...a, status: 'done', metric: 'Sent' } :
      a.id === 'followup' ? { ...a, status: 'working', metric: 'Active (3d Wait)' } : a
    ));

    addLog(
      'outreach_agent', 
      `Outreach dispatched to ${candidate.name} (${demoMode ? 'Safe Demo Inbox: ' + draft.demoTestInbox : candidate.email})`, 
      `Subject: "${draft.subject}". Personalized engineer hooks applied.`, 
      'success'
    );

    addLog(
      'followup_agent', 
      `n8n 72-hour Wait Node initialized for ${candidate.name}`, 
      `If candidate does not reply within 3 days, automated follow-up bump will trigger.`, 
      'info'
    );

    setSelectedCandidate(null);
    showToast(`🚀 Outreach sent safely to ${draft.demoTestInbox}!`);
  };

  const handleReset = () => {
    setBrief(INITIAL_BRIEF);
    setCandidates(getInitialCandidates());
    setLogs(INITIAL_ACTIVITY_LOGS);
    setAgents(initialAgents);
    setActiveStep(3);
    showToast('Demo state reset successfully');
  };

  return (
    <div className="min-h-screen bg-[#07080d] py-8 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-6 z-50 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-medium text-xs shadow-2xl shadow-cyan-900/40 flex items-center gap-2 border border-white/20"
          >
            <Sparkles className="h-4 w-4" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner & Demo Control Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-950/40 via-black to-cyan-950/30 backdrop-blur-xl shadow-2xl mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              HireFlow Live Autonomous Run
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30">
              Interactive 3-Min Demo
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Watch the agents orchestrate end-to-end: from Crustdata profile ingestion to the human judgment gate.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setDemoMode(!demoMode)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium border flex items-center gap-1.5 transition-all ${
              demoMode
                ? 'bg-cyan-950/70 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                : 'bg-zinc-900 border-zinc-700 text-zinc-400'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
            <span>Safety: {demoMode ? 'ON (Test Inbox)' : 'OFF'}</span>
          </button>

          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-white/10 text-xs font-medium flex items-center gap-1.5 transition-all"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          <button
            onClick={handleRunSimulation}
            disabled={isRunning}
            className={`px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-lg shadow-cyan-950/40 flex items-center gap-1.5 transition-all ${
              isRunning ? 'opacity-50 cursor-not-allowed' : 'transform hover:-translate-y-0.5'
            }`}
          >
            <Play className="h-3.5 w-3.5 fill-white" />
            <span>{isRunning ? 'Running Pipeline...' : 'Run Autonomous Sequence'}</span>
          </button>
        </div>
      </div>

      {/* Main Flow: Visual Agents Graph + Activity Feed */}
      <div className="mb-10">
        <AgentFlowDiagram agents={agents} activeStepIndex={activeStep} />
      </div>

      {/* Two Column Layout: Activity Feed & Candidate Shortlist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Live Streaming Log Stream & Brief Context */}
        <div className="lg:col-span-5 space-y-6">
          {/* Active Job Brief Summary Card */}
          <div className="rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl p-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
              <span className="text-xs font-mono text-violet-400 flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5" />
                ACTIVE SEARCH BRIEF
              </span>
              <span className="text-[10px] font-mono text-zinc-400">{brief.companyDomain}</span>
            </div>
            <h3 className="text-base font-bold text-white">{brief.title}</h3>
            <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{brief.description}</p>
            
            <div className="mt-3 pt-3 border-t border-white/5 grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="bg-white/5 p-2 rounded">
                <div className="text-zinc-500 text-[10px]">SALARY RANGE</div>
                <div className="text-white font-semibold">{brief.searchSpec.salaryRange}</div>
              </div>
              <div className="bg-white/5 p-2 rounded">
                <div className="text-zinc-500 text-[10px]">WORK ARRANGEMENT</div>
                <div className="text-cyan-300 font-semibold uppercase">{brief.searchSpec.workArrangement}</div>
              </div>
            </div>
          </div>

          {/* Activity Log Feed */}
          <div className="rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl p-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-cyan-400" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  Live Agent Log Stream
                </span>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            </div>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-2 scrollbar-thin text-xs font-mono">
              <AnimatePresence initial={false}>
                {logs.map((log) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-2.5 rounded-lg border leading-relaxed ${
                      log.level === 'action_required'
                        ? 'bg-amber-950/40 border-amber-500/50 text-amber-200'
                        : log.level === 'success'
                        ? 'bg-emerald-950/20 border-emerald-500/30 text-zinc-200'
                        : 'bg-zinc-950/60 border-white/5 text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] text-zinc-500 mb-0.5">
                      <span>[{log.agent}]</span>
                      <span>Just now</span>
                    </div>
                    <div className="font-semibold text-white text-xs">
                      {log.message}
                    </div>
                    {log.detail && (
                      <div className="text-[11px] text-zinc-400 mt-0.5">
                        {log.detail}
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column: Vetted Candidate Shortlist & Human Judgment Gate */}
        <div className="lg:col-span-7">
          <CandidateShortlist
            candidates={candidates}
            onApprove={handleApproveCandidate}
            onReject={handleRejectCandidate}
            onOpenOutreach={(c) => setSelectedCandidate(c)}
            onBatchApproveAll={handleBatchApproveAll}
          />
        </div>
      </div>

      {/* Outreach Preview & Dispatch Drawer */}
      <AnimatePresence>
        {selectedCandidate && (
          <OutreachDrawer
            candidate={selectedCandidate}
            brief={brief}
            signals={INITIAL_SIGNALS}
            demoMode={demoMode}
            onClose={() => setSelectedCandidate(null)}
            onSendOutreach={handleSendOutreach}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
