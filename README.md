# ⚡ HireFlow: The Full-Stack AI Recruiting Agency

> Built for the **Homingo Hackathon 2026**  
> **Theme:** *"The Full-Stack AI Firm" — an agent-run company that does the WHOLE job a service firm is paid for, with humans only on decisions that need judgment.*

---

## 🌟 Executive Summary

Traditional tech recruiting agencies charge **\$25,000 – \$40,000 per hire** (25% of base salary), take **45 days**, and blast senior software engineers with generic LinkedIn spam.

**HireFlow** is an autonomous, full-stack recruiting firm built specifically for startups. Our AI agent team does the entire job:
1. **Intake & Spec Normalization:** Converts raw founder notes into machine-executable search specifications.
2. **Real-Time Sourcing:** Queries the official **Crustdata API** (`/person` and `/company/enrich`) across 1B+ profiles for verified tenure, skills, and funding momentum.
3. **Evidence-Based Scoring:** Evaluates candidate fit 0–100 with technical justifications and tenure stability risk flags.
4. **The Human Approval Gate (Judgment Step):** Halts and requests human sign-off via web dashboard or 1-tap Slack/Telegram interactive links before any outreach occurs.
5. **Hyper-Personalized Outreach:** Speaks engineer-to-engineer, citing actual GitHub projects and company Series A momentum.
6. **Automated Follow-Up:** An n8n 72-hour Wait Node monitors responses and dispatches polite bumps autonomously.
7. **Pipeline Analytics:** Live metrics showing candidate conversion, \$28,500+ saved per hire, and 38 hours of recruiter busywork eliminated.

---

## 🚀 Live Demo & Reliability

- **One-Click Live Demo:** Visit `/demo` to launch an end-to-end autonomous run with prefilled briefs and real-time streaming activity logs.
- **Resilient Fallback Mode:** Works seamlessly even without API keys or during wifi hiccups using our intelligent cached dataset.
- **Safe Demo Mode (`NEXT_PUBLIC_DEMO_MODE=true`):** Prevents real candidate spam by routing all outreach safely to `recruiting-demo@hireflow.ai`.

---

## 📁 Modular Architecture (Parallel Team Division)

Designed for **4 teammates across 4 days** with clean folder separation to prevent merge conflicts:

```
HireFlow/
├── app/
│   ├── (landing)/page.tsx        # [Person 1] Animated Landing Page (Line scroll, Hero, Comparison)
│   ├── demo/page.tsx             # [Person 2] Live Agent Run View & Interactive Simulation
│   ├── dashboard/page.tsx        # [Person 2] Recruiter Pipeline Dashboard & Funnel Metrics
│   ├── brief/page.tsx            # [Person 2] Job Brief Submission & AI Spec Parser
│   └── api/                      # [Person 3] Next.js API Routes (Sourcing, Scoring, Outreach, Webhooks)
├── components/
│   ├── animations/               # [Person 1] GlowingPipeline, NetworkCanvas, ScoreRing, AgentFlowDiagram
│   ├── dashboard/                # [Person 2] CandidateShortlist, LiveAgentTracker, OutreachDrawer, FunnelMetrics
│   └── landing/                  # [Person 1] Hero, RecruiterComparison, Footer
├── lib/                          # [Person 3]
│   ├── crustdata.ts              # Typed Crustdata API Client (People Search, Company Signals, Response Cache)
│   ├── llm.ts                    # LLM Prompts & Heuristic Engines (Gemini / OpenAI fallback)
│   ├── store.ts                  # Mock Database, Prefilled Briefs & Candidate Store
│   └── types.ts                  # Shared TypeScript Interfaces
└── n8n/                          # [Person 4]
    ├── brief-intake.json         # 1. Brief Intake & Normalization
    ├── sourcing-and-enrichment.json # 2. Crustdata API Orchestration
    ├── scoring.json              # 3. Candidate Scoring & Rank
    ├── approval-gate.json        # 4. Human Approval Gate (Slack/Telegram)
    ├── outreach-and-followup.json# 5. Personalized Outreach & 3-Day Wait Node
    ├── weekly-report.json        # 6. Weekly Monday Pipeline Digest
    └── README.md                 # n8n Cloud Import & Configuration Guide
```

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling & Design:** Tailwind CSS + custom Electric Violet/Cyan design tokens + glassmorphism
- **Animations:** Framer Motion (progressive scroll path, layout animations, floating data packets) + Lightweight Canvas particle network
- **Data & Sourcing:** Crustdata API (`https://api.crustdata.com/person` & `/company/enrich`) with 24-hour credit-saving cache
- **Orchestration:** n8n Cloud (Pro) importable workflows
- **LLM:** Google Gemini 1.5 Flash / OpenAI API (with deterministic fallback engine)

---

## ⚡ Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/your-team/hireflow.git
cd hireflow
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```env
# Crustdata API (Real-time and Database People & Company Search)
CRUSTDATA_API_KEY=your_crustdata_api_key

# LLM Keys (Gemini or OpenAI)
GEMINI_API_KEY=your_gemini_api_key

# Safe Demo Mode (Default ON: keeps candidate outreach in test inbox)
NEXT_PUBLIC_DEMO_MODE=true
DEMO_TEST_INBOX=recruiting-demo@hireflow.ai
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛡️ Privacy & Responsible AI Policy

- **Crustdata API Exclusive:** HireFlow only processes public, verified professional records through authorized Crustdata endpoints.
- **Minimal Retention:** Data is retained solely to evaluate recruitment qualifications for the active brief.
- **Safety by Default:** Outreach automation requires explicit human sign-off; cold emails are never sent indiscriminately.

---

## 🎬 3-Minute Video Pitch Script
See [DEMO_SCRIPT.md](./DEMO_SCRIPT.md) for the exact minute-by-minute live demo walkthrough script.
