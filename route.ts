import { NextRequest, NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function GET(req: NextRequest) {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return NextResponse.json({ error: 'YouTube is not configured yet. Add YOUTUBE_API_KEY to your .env.local file.' }, { status: 503 });
  const q = req.nextUrl.searchParams.get('q')?.trim();
  if (!q) return NextResponse.json({ error: 'Please enter a search term.' }, { status: 400 });
  try {
    const url = new URL('https://www.googleapis.com/youtube/v3/search');
    url.search = new URLSearchParams({ part:'snippet', type:'video', maxResults:'12', q, key }).toString();
    const response = await fetch(url, { next: { revalidate: 120 } });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data.error?.message || 'YouTube API request failed.' }, { status: response.status });
    const items = (data.items || []).map((v: any) => ({ id:v.id?.videoId, title:v.snippet?.title || 'Untitled video', channel:v.snippet?.channelTitle || 'YouTube creator', description:v.snippet?.description || '', thumbnail:v.snippet?.thumbnails?.high?.url || v.snippet?.thumbnails?.medium?.url || '', publishedAt:v.snippet?.publishedAt || new Date().toISOString() })).filter((v: any) => v.id);
    return NextResponse.json({ items });
  } catch { return NextResponse.json({ error: 'Could not connect to YouTube. Please try again.' }, { status: 502 }); }
}
