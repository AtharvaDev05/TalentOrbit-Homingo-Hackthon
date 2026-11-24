'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PipelineHeader } from '@/components/dashboard/PipelineHeader';
import { FunnelMetrics } from '@/components/dashboard/FunnelMetrics';
import { CandidateShortlist } from '@/components/dashboard/CandidateShortlist';
import { OutreachDrawer } from '@/components/dashboard/OutreachDrawer';
import { LiveAgentTracker } from '@/components/dashboard/LiveAgentTracker';
import { 
  INITIAL_BRIEF, 
  INITIAL_SIGNALS, 
  INITIAL_METRICS, 
  getInitialCandidates, 
  INITIAL_ACTIVITY_LOGS 
} from '@/lib/store';
import { ActivityLog, Candidate, JobBrief, OutreachDraft, PipelineMetrics } from '@/lib/types';
import { AgentNodeState } from '@/components/animations/AgentFlowDiagram';
import { Briefcase, Search, BrainCircuit, UserCheck, Send, Clock, Sparkles } from 'lucide-react';

export default function DashboardPage() {
  const [brief, setBrief] = useState<JobBrief>(INITIAL_BRIEF);
  const [candidates, setCandidates] = useState<Candidate[]>(getInitialCandidates());
  const [metrics, setMetrics] = useState<PipelineMetrics>(INITIAL_METRICS);
  const [logs, setLogs] = useState<ActivityLog[]>(INITIAL_ACTIVITY_LOGS);
  const [demoMode, setDemoMode] = useState<boolean>(true);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [activeStep, setActiveStep] = useState<number>(3); // Human Gate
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

  const handleApproveCandidate = (cand: Candidate) => {
    setCandidates(prev => prev.map(c => c.id === cand.id ? { ...c, approvalStatus: 'approved', stage: 'approved' } : c));
    setMetrics(prev => ({ ...prev, totalApproved: prev.totalApproved + 1 }));
    setSelectedCandidate({ ...cand, approvalStatus: 'approved', stage: 'approved' });
    showToast(`Approved ${cand.name}! Opening personalized outreach studio...`);
  };

  const handleRejectCandidate = (cand: Candidate, reason?: string) => {
    setCandidates(prev => prev.map(c => c.id === cand.id ? { ...c, approvalStatus: 'rejected', stage: 'rejected', rejectionReason: reason } : c));
    showToast(`Candidate ${cand.name} rejected.`);
  };

  const handleBatchApproveAll = () => {
    setCandidates(prev => prev.map(c => ({ ...c, approvalStatus: 'approved', stage: 'approved' })));
    setMetrics(prev => ({ ...prev, totalApproved: 5 }));
    setAgents(prev => prev.map(a => a.id === 'approval' ? { ...a, status: 'done', metric: 'Approved (5)' } : a.id === 'outreach' ? { ...a, status: 'working' } : a));
    showToast('Batch approved 5 shortlisted candidates!');
  };

  const handleSendOutreach = (cand: Candidate, draft: OutreachDraft) => {
    setCandidates(prev => prev.map(c => c.id === cand.id ? { ...c, stage: 'contacted', outreachMessage: draft } : c));
    setMetrics(prev => ({ ...prev, totalContacted: prev.totalContacted + 1 }));
    setSelectedCandidate(null);
    showToast(`Outreach successfully sent to ${draft.demoTestInbox}`);
  };

  const handleReset = () => {
    setCandidates(getInitialCandidates());
    setMetrics(INITIAL_METRICS);
    setLogs(INITIAL_ACTIVITY_LOGS);
    setAgents(initialAgents);
    showToast('Pipeline reset to initial demo state');
  };

  return (
    <div className="min-h-screen bg-[#07080d] py-8 px-4 sm:px-6 max-w-7xl mx-auto space-y-8">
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

      {/* 1. Pipeline Header */}
      <PipelineHeader
        brief={brief}
        demoMode={demoMode}
        onToggleDemoMode={() => setDemoMode(!demoMode)}
        onResetDemo={handleReset}
      />

      {/* 2. Conversion Funnel & ROI Velocity */}
      <FunnelMetrics metrics={metrics} />

      {/* 3. Live Agent Graph & Activity Feed */}
      <LiveAgentTracker
        logs={logs}
        agents={agents}
        activeStep={activeStep}
        isRunning={isRunning}
        onRunSimulation={() => {}}
      />

      {/* 4. Shortlisted Candidates & Human Approval Gate */}
      <CandidateShortlist
        candidates={candidates}
        onApprove={handleApproveCandidate}
        onReject={handleRejectCandidate}
        onOpenOutreach={(c) => setSelectedCandidate(c)}
        onBatchApproveAll={handleBatchApproveAll}
      />

      {/* 5. Outreach Drawer */}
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
