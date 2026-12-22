import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: 'AI is not configured yet. Add OPENAI_API_KEY to your .env.local file.' }, { status: 503 });
  try {
    const body = await req.json();
    if (!Array.isArray(body.messages) || body.messages.length === 0) return NextResponse.json({ error: 'Please send a message.' }, { status: 400 });
    if (body.messages.length > 40) return NextResponse.json({ error: 'This conversation is too long. Start a new chat.' }, { status: 400 });
    const messages = body.messages.map((m: any) => ({ role: m.role === 'assistant' ? 'assistant' as const : 'user' as const, content: String(m.content || '').slice(0, 12000) }));
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.chat.completions.create({ model: process.env.OPENAI_MODEL || 'gpt-4o-mini', messages: [{ role:'system', content:'You are Omni AI, a helpful, accurate, friendly assistant. Explain clearly, structure answers, and be honest about uncertainty.' }, ...messages], temperature:0.7, max_tokens:1800 });
    return NextResponse.json({ reply: result.choices[0]?.message?.content || 'I could not generate a response. Please try again.' });
  } catch (err: any) {
    const status = err?.status === 401 ? 401 : 502;
    return NextResponse.json({ error: err?.status === 401 ? 'The AI API key was rejected. Check OPENAI_API_KEY.' : 'The AI service could not complete the request. Check your API account and try again.' }, { status });
  }
}
