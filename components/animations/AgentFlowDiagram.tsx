'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Search, 
  BrainCircuit, 
  UserCheck, 
  Send, 
  Clock, 
  CheckCircle,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { AgentStatus } from '@/lib/types';

export interface AgentNodeState {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  icon: any;
  metric?: string;
}

interface AgentFlowDiagramProps {
  agents: AgentNodeState[];
  activeStepIndex: number;
}

export function AgentFlowDiagram({ agents, activeStepIndex }: AgentFlowDiagramProps) {
  const getStatusBadge = (status: AgentStatus) => {
    switch (status) {
      case 'working':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 animate-pulse">
            <Loader2 className="h-2.5 w-2.5 animate-spin" /> WORKING
          </span>
        );
      case 'done':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
            <CheckCircle className="h-2.5 w-2.5" /> DONE
          </span>
        );
      case 'waiting_approval':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-950/90 text-amber-300 border border-amber-500/50 animate-bounce">
            <AlertCircle className="h-2.5 w-2.5" /> HUMAN GATE
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-500 border border-zinc-800">
            IDLE
          </span>
        );
    }
  };

  return (
    <div className="relative w-full rounded-2xl border border-violet-500/20 bg-black/40 backdrop-blur-xl p-6 shadow-2xl overflow-hidden">
      {/* Subtle background grid pattern */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(rgba(139, 92, 246, 0.4) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}
      />

      <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-3 relative z-10">
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
            Autonomous Agent Orchestration Graph
          </h4>
          <p className="text-xs text-zinc-400">n8n Cloud Engine • Crustdata Real-Time Pipeline</p>
        </div>
        <div className="text-xs font-mono text-zinc-400 bg-white/5 px-3 py-1 rounded-lg border border-white/10">
          Stage {activeStepIndex + 1} of {agents.length} Active
        </div>
      </div>

      {/* Nodes and Flow Lines Container */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {agents.map((agent, index) => {
          const Icon = agent.icon;
          const isCurrent = index === activeStepIndex;
          const isDone = agent.status === 'done';
          const isGate = agent.id === 'approval';

          return (
            <motion.div
              key={agent.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`relative rounded-xl p-3 border transition-all duration-300 ${
                isCurrent 
                  ? 'bg-violet-950/40 border-cyan-400/80 shadow-[0_0_20px_rgba(6,182,212,0.3)] ring-1 ring-cyan-400/40' 
                  : isDone
                  ? 'bg-zinc-900/60 border-emerald-500/30'
                  : isGate
                  ? 'bg-amber-950/20 border-amber-500/30'
                  : 'bg-zinc-900/40 border-white/5 opacity-70'
              }`}
            >
              {/* Connector line on larger screens */}
              {index < agents.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-3 h-[2px] bg-zinc-700 z-0">
                  {/* Animated data packet traveling along connecting line */}
                  {isCurrent && (
                    <motion.div
                      className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4] absolute -top-[3px]"
                      animate={{ x: [0, 12] }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                </div>
              )}

              <div className="flex items-center justify-between mb-2">
                <div className={`p-1.5 rounded-lg ${
                  isCurrent ? 'bg-cyan-500/20 text-cyan-300' : isDone ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-zinc-400'
                }`}>
                  <Icon className="h-4 w-4" />
                </div>
                {getStatusBadge(agent.status)}
              </div>

              <div className="text-xs font-semibold text-white truncate" title={agent.name}>
                {agent.name}
              </div>
              <div className="text-[10px] text-zinc-400 truncate mb-2">
                {agent.role}
              </div>

              {agent.metric && (
                <div className="text-[10px] font-mono text-cyan-300/90 bg-black/40 px-2 py-0.5 rounded border border-white/5 truncate">
                  {agent.metric}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
