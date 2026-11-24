# HireFlow n8n Workflows Guide

This folder contains the complete, production-ready n8n workflows powering **HireFlow: The Full-Stack AI Recruiting Agency**.

---

## Workflows Included

| File | Name | Trigger | Role |
| :--- | :--- | :--- | :--- |
| `brief-intake.json` | 1. Brief Intake & Spec Parser | Webhook (POST `/brief-intake`) | Normalizes raw founder job briefs into strict search specs |
| `sourcing-and-enrichment.json` | 2. Crustdata Sourcing & Signals | Webhook / API trigger | Queries Crustdata `/person` & `/company/enrich` for talent pool |
| `scoring.json` | 3. Candidate Scoring & Rank | Webhook / API trigger | AI evaluates fit 0-100, assigns reasoning & risks, filters ≥80% |
| `approval-gate.json` | 4. Human Approval Gate | Webhook | Delivers shortlist cards to Slack/Telegram with approve/reject actions |
| `outreach-and-followup.json` | 5. Outreach & Follow-up | Candidate approval | Drafts personalized email, tests demo safety, waits 3d for bump |
| `weekly-report.json` | 6. Weekly Pipeline Summary | Schedule (Mon 9 AM) | Aggregates pipeline velocity, response rates, and cost savings |

---

## How to Import into n8n Cloud

1. Log in to your **n8n Cloud** workspace.
2. In the top-right menu of the workflow editor, click **`...` (More options)** > **Import from File**.
3. Select any `.json` file from this `/n8n/` directory.
4. Click **Save** and toggle the workflow to **Active**.

---

## Environment Variables to Configure in n8n

Go to **Settings** > **Variables** in n8n (or configure in `.env` if self-hosting):

```env
# Crustdata API Authentication
CRUSTDATA_API_KEY=your_crustdata_api_token

# Application Base URL
NEXT_PUBLIC_APP_URL=https://hireflow.ai # or http://localhost:3000

# LLM Keys
GEMINI_API_KEY=your_gemini_api_key

# Human Notification Webhooks
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...

# Safety Mode (default: true routes all candidate outreach to test inbox)
NEXT_PUBLIC_DEMO_MODE=true
DEMO_TEST_INBOX=recruiting-demo@hireflow.ai
```

---

## The Human-in-the-Loop Judgment Gate

In line with the hackathon theme (*"The Full-Stack AI Firm: humans only on decisions that need judgment"*), **HireFlow** operates fully autonomously during sourcing, enrichment, scoring, and follow-ups. 

Workflow `approval-gate.json` halts automated outreach until a human founder or recruiter:
1. Approves the candidate batch via Slack/Telegram button, or
2. Clicks "Approve & Queue Outreach" in the HireFlow Web Dashboard.
