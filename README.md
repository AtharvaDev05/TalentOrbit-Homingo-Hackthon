# TalentOrbit — Autonomous AI Recruiting Operations

> **The Full-Stack AI Recruiting Firm for Startups**  
> Autonomous candidate sourcing, evidence-based scoring, human-in-the-loop approval, and personalized outreach—built with **Next.js 14**, **Supabase**, **Gemini**, and the **Crustdata API**.

---

## Executive Summary

Traditional recruiting agencies charge **\$25,000–\$40,000 per hire**, take **45 days**, and send generic outreach. **TalentOrbit** automates the operational pipeline end-to-end while keeping company HR mediators in control of high-stakes hiring decisions:

1. **Company HR Auth (`/login`):** Registered HR mediators sign in via **Company Domain + Employee ID + Password** (or register a new company with Full Name, Gender, Company Name, Work Email, and Password), backed by **Supabase** (`scrypt` password hashing + signed HTTP-only session cookies).
2. **Job Brief Intake & History (`/brief`):** Converts conversational briefs into structured `SearchSpec`s via **Gemini**, saves each JD to the HR's personal Supabase history, and tracks accepted/rejected candidate results per JD (with individual JD deletion).
3. **Live Agent Run (`/demo`):**
   * **Guest Mode:** Displays a safe dummy preview (**Acme Demo Corp**, generic placeholder profiles like John Doe & Jane Smith) without calling live APIs.
   * **Logged-In HR Mode:** Sources real candidates via **Crustdata (`/person/search` & `/company/enrich`)**, scores them `72–97` with differentiated criteria, and displays a collapsible **Score Distribution** + per-candidate **Score Breakdown** and bulleted **Work Trajectory**.
4. **Human Judgment Gate:** HR reviews evidence and concerns, approves or rejects candidates (auto-drafting polite rejection emails), or batch-approves pending candidates (`Approve All`).
5. **Segregated Emails Inbox (`/emails`):** Filter by saved JD, inspect collapsed-by-default **Accepted** outreach and **Rejected** emails, and delete individual email records (synced with Supabase + `localStorage`).
6. **Automated Follow-Up & Cron (`vercel.json`):** Native Next.js cron routes (`/api/cron/followups`, `/api/cron/weekly-report`) handle 72-hour follow-ups and weekly pipeline digests.

---

## Project Structure

```text
TalentOrbit/
├── app/
│   ├── (landing)/page.tsx        # Public landing page (Hero, Scroll Pipeline, Comparison, Footer)
│   ├── login/page.tsx            # Company HR Login & Register (3 seeded demo companies)
│   ├── brief/page.tsx            # HR-protected Job Brief Intake & per-HR JD History
│   ├── demo/page.tsx             # Live Agent Run (Guest dummy mode vs. HR live Crustdata mode)
│   ├── emails/page.tsx           # HR-protected Segregated Accepted/Rejected Emails Inbox
│   └── api/                      # Auth, Briefs/History, Sourcing, Scoring, Outreach, Cron routes
├── components/
│   ├── animations/               # AgentFlowDiagram, GlowingPipeline, NetworkCanvas, ScoreRing, CountUpNumber
│   ├── dashboard/                # CandidateShortlist, OutreachDrawer, ResponsesInbox
│   ├── landing/                  # Hero, RecruiterComparison, Footer
│   └── layout/                   # NavbarLinks, NavAuthBadge, ThemeToggle (Light/Dark Mode)
├── db/schema.sql                 # Supabase Postgres schema (companies, hr_users, job_briefs)
├── lib/                          # auth.ts, db.ts (Supabase), crustdata.ts, llm.ts, automation.ts, storage.ts
├── public/logo.png               # TalentOrbit logo
└── vercel.json                   # Native Vercel Cron configuration
```

---

## Tech Stack

* **Framework:** Next.js 14 (App Router, TypeScript)
* **Styling & Animation:** Tailwind CSS (**Operations Command Center** theme with Light & Dark modes) + Framer Motion
* **Database:** Supabase Postgres (`@supabase/supabase-js`)
* **Talent & Company Data:** Crustdata API (`https://api.crustdata.com/person/search` & `/company/enrich`) with 24-hour response caching
* **LLM:** Google Gemini (`gemini-2.5-flash-lite` / `gemini-flash-latest` with deterministic fallback)

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure `.env`
Copy `.env.example` to `.env` and fill in your credentials:
```env
CRUSTDATA_API_KEY=your_crustdata_api_key
GEMINI_API_KEY=your_gemini_api_key

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
SESSION_SECRET=any-long-random-secret

NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_DEMO_MODE=true
DEMO_TEST_INBOX=recruiting-demo@hireflow.ai
```

### 3. Initialize Supabase Tables
Run [db/schema.sql](./db/schema.sql) once in **Supabase Dashboard → SQL Editor**. Three demo companies (**Linear**, **Vercel**, **Scale AI**) are auto-seeded on first login.

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

---

## Privacy & Responsible Use
* TalentOrbit queries public professional and company signals strictly through authorized **Crustdata API** endpoints.
* **Safe Demo Mode** (`NEXT_PUBLIC_DEMO_MODE=true`) routes all outreach and rejection emails to a test inbox so real candidates are never contacted during testing.
