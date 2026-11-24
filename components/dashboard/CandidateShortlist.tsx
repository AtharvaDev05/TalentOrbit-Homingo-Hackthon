'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserCheck, 
  UserX, 
  Mail, 
  Linkedin, 
  ChevronDown, 
  ChevronUp, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles, 
  Briefcase, 
  MapPin, 
  Clock,
  Eye,
  Send,
  SlidersHorizontal,
  Building2
} from 'lucide-react';
import { Candidate } from '@/lib/types';
import { ScoreRing } from '@/components/animations/ScoreRing';

interface CandidateShortlistProps {
  candidates: Candidate[];
  onApprove: (candidate: Candidate) => void;
  onReject: (candidate: Candidate, reason?: string) => void;
  onOpenOutreach: (candidate: Candidate) => void;
  onBatchApproveAll: () => void;
}

export function CandidateShortlist({
  candidates,
  onApprove,
  onReject,
  onOpenOutreach,
  onBatchApproveAll
}: CandidateShortlistProps) {
  const [expandedId, setExpandedId] = useState<string | null>(candidates[0]?.id || null);
  const [rejectingCand, setRejectingCand] = useState<Candidate | null>(null);
  const [rejectReason, setRejectReason] = useState<string>('Candidate tenure too brief or stack misaligned.');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const pendingCount = candidates.filter(c => c.approvalStatus === 'unreviewed').length;

  return (
    <div className="space-y-6">
      {/* Shortlist Section Header & Batch Human Gate Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl border border-amber-500/30 bg-amber-950/10 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 animate-ping" />
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              Human Judgment Gate: Vetted Candidate Shortlist ({candidates.length})
            </h3>
          </div>
          <p className="text-xs text-zinc-400 mt-0.5">
            AI has filtered and scored the candidate pool. Review evidence and approve outreach.
          </p>
        </div>

        {pendingCount > 0 && (
          <button
            onClick={onBatchApproveAll}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-semibold text-xs shadow-lg shadow-emerald-950/50 flex items-center gap-1.5 transition-all"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Approve All ({pendingCount}) & Queue Outreach</span>
          </button>
        )}
      </div>

      {/* Candidate List with smooth layout animations */}
      <div className="space-y-4">
        <AnimatePresence>
          {candidates.map((cand, index) => {
            const isExpanded = expandedId === cand.id;
            const isApproved = cand.approvalStatus === 'approved';
            const isRejected = cand.approvalStatus === 'rejected';

            return (
              <motion.div
                key={cand.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isApproved
                    ? 'border-emerald-500/40 bg-emerald-950/10'
                    : isRejected
                    ? 'border-red-500/30 bg-red-950/10 opacity-60'
                    : 'border-white/10 bg-black/60 hover:border-violet-500/40'
                } backdrop-blur-xl shadow-xl`}
              >
                {/* Header Row */}
                <div 
                  className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer select-none"
                  onClick={() => toggleExpand(cand.id)}
                >
                  <div className="flex items-center gap-4">
                    {/* Rank Indicator */}
                    <div className="text-xs font-mono font-bold text-zinc-500">
                      #{index + 1}
                    </div>

                    {/* Avatar */}
                    <div className="relative">
                      <img
                        src={cand.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"}
                        alt={cand.name}
                        className="h-12 w-12 rounded-xl object-cover border border-white/10"
                      />
                      {isApproved && (
                        <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-500 text-black flex items-center justify-center">
                          <CheckCircle2 className="h-3 w-3 stroke-[3]" />
                        </div>
                      )}
                    </div>

                    {/* Basic Info */}
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold text-white hover:text-cyan-300 transition-colors">
                          {cand.name}
                        </h4>
                        <a
                          href={cand.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-zinc-400 hover:text-cyan-400"
                        >
                          <Linkedin className="h-3.5 w-3.5" />
                        </a>
                      </div>
                      <p className="text-xs text-zinc-300 font-medium line-clamp-1">
                        {cand.headline}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-zinc-400 font-mono">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" /> {cand.currentCompany}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {cand.location}
                        </span>
                        <span>•</span>
                        <span>{cand.yearsOfExperience} yrs exp</span>
                      </div>
                    </div>
                  </div>

                  {/* Right side: Score & Status */}
                  <div className="flex items-center gap-4 self-end sm:self-auto">
                    <div className="text-right">
                      <div className="text-[10px] font-mono text-zinc-400 uppercase">Match Score</div>
                      <div className="flex items-center gap-2 justify-end mt-0.5">
                        <ScoreRing score={cand.score || 85} size={38} strokeWidth={3} />
                      </div>
                    </div>

                    <div className="h-8 w-[1px] bg-white/10 hidden sm:block" />

                    <div className="flex items-center gap-2">
                      {isApproved ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenOutreach(cand);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>View Outreach</span>
                        </button>
                      ) : isRejected ? (
                        <span className="px-2.5 py-1 rounded-lg bg-red-950/60 border border-red-500/30 text-red-400 text-xs font-mono">
                          Rejected
                        </span>
                      ) : (
                        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => onApprove(cand)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1 transition-all shadow-md shadow-emerald-950/30"
                          >
                            <UserCheck className="h-3.5 w-3.5" />
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => setRejectingCand(cand)}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-red-400 transition-all border border-white/5"
                            title="Reject candidate"
                          >
                            <UserX className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}

                      <div className="text-zinc-500 ml-1">
                        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Details: AI Reasoning & Concerns */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-white/10 p-5 bg-black/40 space-y-4 text-xs"
                    >
                      {/* Evidence & Concern Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3.5 rounded-xl bg-violet-950/20 border border-violet-500/30">
                          <div className="flex items-center gap-1.5 text-violet-300 font-semibold mb-1">
                            <Sparkles className="h-3.5 w-3.5" />
                            AI Match Rationale
                          </div>
                          <p className="text-zinc-300 leading-relaxed">
                            {cand.reasoning || "Strong architectural overlap with Next.js distributed pipelines."}
                          </p>
                        </div>

                        <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30">
                          <div className="flex items-center gap-1.5 text-amber-300 font-semibold mb-1">
                            <AlertCircle className="h-3.5 w-3.5" />
                            Concerns & Risk Assessment
                          </div>
                          <p className="text-zinc-300 leading-relaxed">
                            {cand.concerns || "Assess equity cliff and willingness to transition to early-stage pace."}
                          </p>
                        </div>
                      </div>

                      {/* Work History Timeline from Crustdata */}
                      <div>
                        <div className="text-xs font-bold text-white mb-2 uppercase font-mono tracking-wider">
                          Enriched Work Trajectory (Crustdata)
                        </div>
                        <div className="space-y-2">
                          {cand.workHistory.map((role, rIdx) => (
                            <div key={rIdx} className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                              <div>
                                <span className="font-semibold text-white">{role.title}</span>
                                <span className="text-zinc-400"> @ {role.company}</span>
                                {role.description && (
                                  <p className="text-[11px] text-zinc-400 mt-0.5">{role.description}</p>
                                )}
                              </div>
                              <span className="text-[10px] font-mono text-zinc-500 flex-shrink-0">
                                {role.durationMonths ? `${role.durationMonths} mos` : '2+ years'} {role.isCurrent && '• Current'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Verified Skills */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10px] text-zinc-500 font-mono mr-2">VERIFIED SKILLS:</span>
                        {cand.skills.map((skill, sIdx) => (
                          <span key={sIdx} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] text-zinc-300 font-mono">
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Action buttons inside drawer */}
                      <div className="pt-2 flex items-center justify-between border-t border-white/5">
                        <span className="text-[10px] text-zinc-500 font-mono">
                          ID: {cand.id} • Stored safely via Crustdata API
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onOpenOutreach(cand)}
                            className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium flex items-center gap-1.5 transition-all"
                          >
                            <Mail className="h-3.5 w-3.5 text-cyan-400" />
                            <span>Preview Personalized Email</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Reject Modal */}
      {rejectingCand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl border border-red-500/30 bg-zinc-950 p-6 shadow-2xl space-y-4"
          >
            <h4 className="text-base font-bold text-white">
              Reject Candidate: {rejectingCand.name}
            </h4>
            <p className="text-xs text-zinc-400">
              Provide feedback so the Scoring and Sourcing agents can adapt and retune the candidate threshold.
            </p>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="w-full h-24 rounded-xl border border-white/10 bg-black/60 p-3 text-xs text-zinc-200 focus:outline-none focus:border-red-500"
              placeholder="Reason for rejection..."
            />
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setRejectingCand(null)}
                className="px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onReject(rejectingCand, rejectReason);
                  setRejectingCand(null);
                }}
                className="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold"
              >
                Confirm Rejection
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
