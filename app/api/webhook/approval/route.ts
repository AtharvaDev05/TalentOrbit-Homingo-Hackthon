import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, candidateId, reviewer } = body;

    return NextResponse.json({
      success: true,
      action: action || 'approve',
      candidateId: candidateId || 'all',
      reviewedBy: reviewer || 'Slack/Telegram Integration',
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
