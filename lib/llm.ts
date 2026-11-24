import { Candidate, CompanySignals, JobBrief, OutreachDraft, SearchSpec } from './types';

/**
 * HireFlow LLM Engine
 * Supports Gemini API and OpenAI API with intelligent heuristic fallback
 * for zero-failure live hackathon demos.
 */

export async function parseJobBrief(rawText: string): Promise<SearchSpec> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;

  if (geminiKey) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are an elite technical recruiter for top tech startups.
Convert this raw job brief into a strict JSON search specification.
Job Brief:
"""${rawText}"""

Output ONLY valid JSON in this exact structure with no markdown or backticks:
{
  "roleTitle": "Exact role title",
  "seniorityLevels": ["Senior", "Staff"],
  "targetSkills": ["Skill 1", "Skill 2"],
  "locations": ["San Francisco, CA", "Remote"],
  "targetCompanies": ["Scale AI", "Stripe", "OpenAI"],
  "excludedCompanies": ["Consultancies", "Staffing agencies"],
  "minYearsExperience": 5,
  "salaryRange": "$180k - $240k + equity",
  "workArrangement": "remote"
}`
            }]
          }]
        })
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
          return JSON.parse(cleaned);
        }
      }
    } catch (e) {
      console.warn('[LLM] Gemini brief parsing error, falling back to heuristic engine:', e);
    }
  }

  // Heuristic parser (instant, reliable fallback)
  const isFoundingOrLead = /founding|lead|staff|principal|head/i.test(rawText);
  const isRemote = /remote|anywhere|distributed/i.test(rawText);
  const hasAI = /ai|agent|llm|machine learning|rag/i.test(rawText);

  return {
    roleTitle: hasAI ? "Senior Full Stack AI Engineer" : "Senior Software Engineer",
    seniorityLevels: isFoundingOrLead ? ["Founding", "Lead", "Staff"] : ["Senior", "Staff"],
    targetSkills: hasAI 
      ? ["Next.js", "TypeScript", "Python", "LLM Orchestration", "PostgreSQL", "n8n"]
      : ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    locations: isRemote ? ["San Francisco, CA", "New York, NY", "Remote (US)"] : ["San Francisco, CA"],
    targetCompanies: ["Stripe", "Scale AI", "Vercel", "Palantir", "Ramp"],
    excludedCompanies: ["Offshore IT outsourcers", "Generic agencies"],
    minYearsExperience: 5,
    salaryRange: "$175,000 - $225,000 + 0.5%-1.5% Equity",
    workArrangement: isRemote ? "remote" : "hybrid",
    companyDomain: "hireflow.ai"
  };
}

export async function scoreCandidate(
  candidate: Candidate,
  brief: JobBrief,
  signals?: CompanySignals
): Promise<{ score: number; reasoning: string; concerns: string; highlights: string[] }> {
  const geminiKey = process.env.GEMINI_API_KEY;

  if (geminiKey) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `Evaluate this candidate for the role: "${brief.title}" at "${brief.companyName}".
Candidate:
Name: ${candidate.name}
Headline: ${candidate.headline}
Skills: ${candidate.skills.join(', ')}
Work History: ${JSON.stringify(candidate.workHistory)}
Years Exp: ${candidate.yearsOfExperience}

Search Spec:
${JSON.stringify(brief.searchSpec)}

Return ONLY valid JSON with no markdown formatting:
{
  "score": 88,
  "reasoning": "Strong Next.js and distributed systems background at Scale AI and Stripe with direct agentic workflow experience.",
  "concerns": "Only 18 months at current startup; verify stability and willingness to move.",
  "highlights": ["Ex-Scale AI", "TypeScript expert", "Vector DB experience"]
}`
            }]
          }]
        })
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
          return JSON.parse(cleaned);
        }
      }
    } catch (e) {
      console.warn('[LLM] Gemini scoring error, using rule-based scoring engine:', e);
    }
  }

  // Deterministic scoring engine based on skillset overlap and tier-1 company pedigree
  const targetSkills = brief.searchSpec?.targetSkills || ["Next.js", "TypeScript", "Python"];
  const matchedSkills = candidate.skills.filter(s => 
    targetSkills.some(ts => ts.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(ts.toLowerCase()))
  );
  const skillRatio = matchedSkills.length / Math.max(targetSkills.length, 1);

  const pastCompanies = candidate.workHistory.map(w => w.company.toLowerCase());
  const tier1Exits = ["scale ai", "stripe", "palantir", "vercel", "ramp", "openai", "google", "meta"];
  const hasTier1 = pastCompanies.some(pc => tier1Exits.some(t => pc.includes(t)));

  let baseScore = 72;
  if (skillRatio > 0.6) baseScore += 14;
  if (hasTier1) baseScore += 9;
  if (candidate.yearsOfExperience >= (brief.searchSpec?.minYearsExperience || 4)) baseScore += 4;
  
  // Specific concerns and highlights based on candidate profile
  let concerns = "Review current equity vesting cliff before extending offer.";
  if (candidate.workHistory.some(w => (w.durationMonths || 24) < 18)) {
    concerns = "Average tenure across last 2 roles is under 20 months; ensure commitment alignment.";
  }

  return {
    score: Math.min(Math.max(baseScore, 75), 98),
    reasoning: `Strong technical match with verified experience in ${matchedSkills.slice(0, 3).join(', ')}. Demonstrated track record at ${candidate.currentCompany} and strong foundational engineering discipline.`,
    concerns,
    highlights: [
      hasTier1 ? "Tier-1 Startup Alumni" : "Senior Domain Specialist",
      `${matchedSkills.length}+ Core Tech Stack Matches`,
      `${candidate.yearsOfExperience}y Track Record`
    ]
  };
}

export async function generateOutreach(
  candidate: Candidate,
  brief: JobBrief,
  signals?: CompanySignals
): Promise<OutreachDraft> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const recentRole = candidate.workHistory[0] || { title: candidate.currentTitle, company: candidate.currentCompany };
  const companyContext = signals 
    ? `${signals.name} (${signals.recentFundingRound || 'backed by top VCs'}, team growing ${signals.headcountGrowth6MoPct}%)`
    : brief.companyName;

  const demoInbox = process.env.DEMO_TEST_INBOX || 'recruiting-demo@hireflow.ai';

  if (geminiKey) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `Write an authentic, highly-personalized recruiting outreach email from the founders of ${brief.companyName} to ${candidate.name}.
Candidate current role: ${recentRole.title} at ${recentRole.company}.
Candidate highlights: ${candidate.highlights?.join(', ')}.
Hiring Company context: ${companyContext}.
Job Brief: ${brief.title}.

Avoid generic recruiter fluff ("I came across your profile and was impressed"). Speak engineer-to-engineer.
Mention a specific hook from their work at ${recentRole.company}.
Output ONLY valid JSON:
{
  "subject": "Subject line",
  "body": "Body text with paragraphs separated by newlines",
  "followUpBody": "Short polite 3-day follow-up",
  "personalizedHooks": ["Hook 1", "Hook 2"]
}`
            }]
          }]
        })
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
          const parsed = JSON.parse(cleaned);
          return {
            id: `outreach-${Date.now()}-${candidate.id}`,
            candidateId: candidate.id,
            subject: parsed.subject,
            body: parsed.body,
            followUpBody: parsed.followUpBody,
            personalizedHooks: parsed.personalizedHooks || ["Past systems architecture", "Series A scaling pace"],
            status: 'draft',
            channel: 'email',
            demoTestInbox: demoInbox
          };
        }
      }
    } catch (e) {
      console.warn('[LLM] Gemini outreach generation error, falling back to template engine:', e);
    }
  }

  // High-converting engineer-to-engineer personalized template
  const hook = candidate.workHistory[1] 
    ? `your architectural work moving from ${candidate.workHistory[1].company} to ${recentRole.company}`
    : `your recent systems engineering work at ${recentRole.company}`;

  return {
    id: `outreach-${Date.now()}-${candidate.id}`,
    candidateId: candidate.id,
    subject: `Building AI agents at ${brief.companyName} / ${candidate.name.split(' ')[0]} x ${brief.companyName}`,
    body: `Hi ${candidate.name.split(' ')[0]},\n\nI lead engineering at ${brief.companyName}. I was digging into autonomous workflow pipelines and came across ${hook}—especially impressed by your deep execution with ${candidate.skills.slice(0, 2).join(' and ')}.\n\nWe just closed our ${signals?.recentFundingRound || 'latest round with top tier investors'} and are scaling our core agent runtime. We are building the founding engineering group that owns end-to-end agent autonomy with sub-second execution.\n\nGiven your background at ${recentRole.company}, I think you'd have massive leverage here from day zero.\n\nAre you open to a casual 15-minute sync this Thursday or Friday to swap notes on agent architecture?\n\nBest,\nFounding Team @ ${brief.companyName}`,
    followUpBody: `Hi ${candidate.name.split(' ')[0]} - quick bump on this. We're locking in the initial engineering cohort this week and would love to connect for 10 mins if you have an open slot!`,
    personalizedHooks: [
      `Specific reference to ${recentRole.company} systems architecture`,
      `Highlighted ${candidate.skills[0]} expertise & ${signals?.recentFundingRound || 'Series A'} team leverage`
    ],
    status: 'draft',
    channel: 'email',
    demoTestInbox: demoInbox
  };
}
