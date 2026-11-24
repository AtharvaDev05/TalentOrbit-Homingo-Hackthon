'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Send, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Copy, 
  Edit3,
  Building,
  User,
  ArrowRight
} from 'lucide-react';
import { Candidate, CompanySignals, JobBrief, OutreachDraft } from '@/lib/types';

interface OutreachDrawerProps {
  candidate: Candidate | null;
  brief: JobBrief;
  signals?: CompanySignals;
  demoMode: boolean;
  onClose: () => void;
  onSendOutreach: (candidate: Candidate, draft: OutreachDraft) => void;
}

export function OutreachDrawer({
  candidate,
  brief,
  signals,
  demoMode,
  onClose,
  onSendOutreach
}: OutreachDrawerProps) {
  if (!candidate) return null;

  const [activeTab, setActiveTab] = useState<'initial' | 'followup'>('initial');
  const [subject, setSubject] = useState(
    candidate.outreachMessage?.subject || 
    `Building autonomous AI agents at ${brief.companyName} / ${candidate.name.split(' ')[0]} x ${brief.companyName}`
  );
  const [body, setBody] = useState(
    candidate.outreachMessage?.body || 
    `Hi ${candidate.name.split(' ')[0]},\n\nI lead engineering at ${brief.companyName}. I was checking out your work at ${candidate.currentCompany}—really impressed by your systems background and deep execution across ${candidate.skills.slice(0, 2).join(' & ')}.\n\nWe just closed our Series A with top tier investors and are scaling our core agent runtime. Given your background, you'd have massive leverage here from day zero.\n\nWould you be open to a casual 15-minute sync this Thursday or Friday to swap notes?\n\nBest,\nFounding Team @ ${brief.companyName}`
  );
  const [followUp, setFollowUp] = useState(
    candidate.outreachMessage?.followUpBody || 
    `Hi ${candidate.name.split(' ')[0]} - quick bump on this. We're locking in our founding engineering cohort this week and would love to connect if you have 10 mins!`
  );

  const [isCopied, setIsCopied] = useState(false);
  const [isDispatched, setIsDispatched] = useState(candidate.stage === 'contacted');

  const handleCopy = () => {
    navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDispatch = () => {
    const draft: OutreachDraft = {
      id: `outreach-${Date.now()}`,
      candidateId: candidate.id,
      subject,
      body,
      followUpBody: followUp,
      personalizedHooks: [
        `Referenced ${candidate.currentCompany} tenure`,
        `Integrated ${brief.companyName} Series A signal`
      ],
      status: 'sent',
      sentAt: new Date().toISOString(),
      channel: 'email',
      demoTestInbox: demoMode ? 'recruiting-demo@hireflow.ai' : candidate.email
    };

    setIsDispatched(true);
    onSendOutreach(candidate, draft);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-xl h-full bg-zinc-950 border-l border-white/10 p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
      >
        {/* Header */}
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-bold text-white">
                  Personalized Outreach Studio
                </h3>
                <p className="text-xs text-zinc-400">
                  Target: <strong className="text-white">{candidate.name}</strong> ({candidate.currentCompany})
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Demo Safety Banner */}
          {demoMode && (
            <div className="mb-4 p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center gap-2.5 text-xs text-cyan-200">
              <ShieldCheck className="h-4 w-4 text-cyan-400 flex-shrink-0" />
              <span>
                <strong>Demo Mode Active:</strong> Safe test inbox <code>recruiting-demo@hireflow.ai</code> will receive this email. The real candidate will NOT be spammed.
              </span>
            </div>
          )}

          {/* Tab selector: Initial Outreach vs 3-Day Follow-Up */}
          <div className="flex rounded-xl bg-black/60 p-1 border border-white/10 mb-4">
            <button
              onClick={() => setActiveTab('initial')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'initial' 
                  ? 'bg-violet-600 text-white shadow-md' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Initial Outreach (Step 1)
            </button>
            <button
              onClick={() => setActiveTab('followup')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'followup' 
                  ? 'bg-violet-600 text-white shadow-md' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Clock className="h-3 w-3" />
              <span>+3 Days Auto-Follow-up</span>
            </button>
          </div>

          {activeTab === 'initial' ? (
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-mono text-zinc-400 uppercase">Subject Line</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl border border-white/10 bg-black/50 text-xs text-white focus:outline-none focus:border-violet-500 font-mono"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-zinc-400 uppercase">Email Body</label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={9}
                  className="w-full mt-1 p-3 rounded-xl border border-white/10 bg-black/50 text-xs text-zinc-200 focus:outline-none focus:border-violet-500 leading-relaxed font-sans"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs text-emerald-300">
                <strong>n8n Automation Logic:</strong> This follow-up triggers automatically 72 hours after initial send if candidate has not replied.
              </div>
              <div>
                <label className="text-[11px] font-mono text-zinc-400 uppercase">Follow-up Message</label>
                <textarea
                  value={followUp}
                  onChange={(e) => setFollowUp(e.target.value)}
                  rows={6}
                  className="w-full mt-1 p-3 rounded-xl border border-white/10 bg-black/50 text-xs text-zinc-200 focus:outline-none focus:border-violet-500 leading-relaxed font-sans"
                />
              </div>
            </div>
          )}

          {/* AI Hooks Used Badge */}
          <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/5 text-[11px]">
            <span className="text-zinc-400 font-mono">Personalized AI Signals: </span>
            <span className="text-cyan-300">
              {candidate.currentCompany} architecture • Series A team scaling • {candidate.skills[0]} expertise
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-white/10 pt-4 flex items-center justify-between gap-3 mt-6">
          <button
            onClick={handleCopy}
            className="px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium flex items-center gap-1.5 transition-all border border-white/10"
          >
            {isCopied ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{isCopied ? 'Copied!' : 'Copy'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 text-xs"
            >
              Close
            </button>
            <button
              onClick={handleDispatch}
              disabled={isDispatched}
              className={`px-5 py-2 rounded-xl font-semibold text-xs flex items-center gap-1.5 transition-all ${
                isDispatched
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40 cursor-default'
                  : 'bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white shadow-lg shadow-cyan-950/40'
              }`}
            >
              {isDispatched ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Outreach Dispatched</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>{demoMode ? 'Send to Demo Inbox' : 'Send to Candidate'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
