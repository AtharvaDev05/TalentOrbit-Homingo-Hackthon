import { NextResponse } from 'next/server';
import { generateOutreach } from '@/lib/llm';
import { Candidate, CompanySignals, JobBrief } from '@/lib/types';
import { INITIAL_BRIEF, INITIAL_SIGNALS } from '@/lib/store';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const candidate: Candidate = body.candidate;
    const brief: JobBrief = body.brief || INITIAL_BRIEF;
    const signals: CompanySignals = body.companySignals || INITIAL_SIGNALS;

    if (!candidate) {
      return NextResponse.json({ error: 'Candidate required for outreach generation' }, { status: 400 });
    }

    const draft = await generateOutreach(candidate, brief, signals);

    // Check if user requested dispatch
    if (body.dispatch) {
      const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== 'false';
      const targetInbox = isDemoMode 
        ? (process.env.DEMO_TEST_INBOX || 'recruiting-demo@hireflow.ai')
        : (candidate.email || 'recruiting-demo@hireflow.ai');

      draft.status = 'sent';
      draft.sentAt = new Date().toISOString();
      draft.demoTestInbox = targetInbox;

      // In a real production setup, trigger n8n outreach workflow webhook here
      if (process.env.N8N_OUTREACH_WEBHOOK) {
        try {
          await fetch(process.env.N8N_OUTREACH_WEBHOOK, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ candidate, outreach: draft, demoMode: isDemoMode }),
          });
        } catch (e) {
          console.warn('[Outreach] n8n webhook notification warning:', e);
        }
      }

      return NextResponse.json({
        success: true,
        outreach: draft,
        dispatched: true,
        demoMode: isDemoMode,
        notice: isDemoMode ? `Safe Demo Mode: Sent to simulated inbox ${targetInbox}` : `Sent to candidate.`
      });
    }

    return NextResponse.json({
      success: true,
      outreach: draft,
      dispatched: false
    });
  } catch (error: any) {
    console.error('API /outreach error:', error);
    return NextResponse.json({ error: error.message || 'Outreach generation failed' }, { status: 500 });
  }
}
