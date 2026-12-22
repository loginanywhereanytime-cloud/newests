'use client';
import { useEffect, useRef, useState } from 'react';
import { Bot, Compass, Search, Send, Sparkles, Youtube, Menu, Plus, PanelLeftClose, ExternalLink, Play, MessageSquare, Settings2, Trash2 } from 'lucide-react';

type Video = { id: string; title: string; channel: string; description: string; thumbnail: string; publishedAt: string };
type Message = { role: 'user' | 'assistant'; content: string };
const starterPrompts = ['Explain a difficult topic in simple words', 'Give me 10 YouTube video ideas', 'Create a 30-day learning plan'];

export default function Home() {
  const [tab, setTab] = useState<'discover'|'chat'>('discover');
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState<Video[]>([]);
  const [loadingVideos, setLoadingVideos] = useState(false);
  const [videoError, setVideoError] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [prompt, setPrompt] = useState('');
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState('');
  const [sidebar, setSidebar] = useState(true);
  const [activeVideo, setActiveVideo] = useState<string|null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, sending]);

  async function searchVideos(e?: React.FormEvent) {
    e?.preventDefault(); const q = query.trim(); if (!q) return;
    setLoadingVideos(true); setVideoError(''); setActiveVideo(null);
    try { const r = await fetch(`/api/youtube?q=${encodeURIComponent(q)}`); const data = await r.json(); if (!r.ok) throw new Error(data.error || 'Search failed'); setVideos(data.items || []); }
    catch (err) { setVideoError(err instanceof Error ? err.message : 'Unable to search YouTube.'); }
    finally { setLoadingVideos(false); }
  }
  async function sendMessage(text = prompt) {
    const value = text.trim(); if (!value || sending) return;
    const next = [...messages, { role: 'user' as const, content: value }]; setMessages(next); setPrompt(''); setSending(true); setChatError('');
    try { const r = await fetch('/api/chat', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ messages: next }) }); const data = await r.json(); if (!r.ok) throw new Error(data.error || 'AI request failed'); setMessages([...next, { role:'assistant', content:data.reply }]); }
    catch (err) { setChatError(err instanceof Error ? err.message : 'AI chat is unavailable.'); }
    finally { setSending(false); }
  }
  function newChat() { setMessages([]); setChatError(''); setTab('chat'); }
  return <main className="app-shell">
    <aside className={`sidebar ${sidebar?'':'collapsed'}`}>
      <div className="brand"><div className="brand-mark"><Sparkles size={19}/></div>{sidebar && <span>omni<span className="brand-accent">view</span></span>}</div>
      <button className="nav-item active" onClick={()=>setTab('discover')}><Compass size={18}/>{sidebar&&'Discover'}</button>
      <button className="nav-item" onClick={()=>setTab('chat')}><MessageSquare size={18}/>{sidebar&&'AI Chat'}</button>
      <button className="nav-item" onClick={newChat}><Plus size={18}/>{sidebar&&'New conversation'}</button>
      {sidebar && <><div className="side-label">WORKSPACE</div><div className="side-note"><Bot size={17}/><span>AI assistant</span><span className="online-dot"/></div><div className="side-note"><Youtube size={17}/><span>YouTube search</span></div><div className="side-bottom"><div className="profile">OV</div><div><b>My workspace</b><small>Personal account</small></div><Settings2 size={17}/></div></>}
      <button className="collapse-btn" onClick={()=>setSidebar(!sidebar)} aria-label="Toggle sidebar"><PanelLeftClose size={17}/></button>
    </aside>
    <section className="main-area">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>{tab==='discover'?'Discover':'AI Chat'}</b></div><div className="top-actions"><span className="status-pill"><i/> All systems ready</span><div className="avatar">U</div></div></header>
      {tab==='discover' ? <div className="content discover-content">
        <div className="hero"><div className="eyebrow"><Sparkles size={14}/> YOUR UNIFIED CREATIVE WORKSPACE</div><h1>Explore more.<br/><span>Understand anything.</span></h1><p>Search YouTube and ask AI — all in one calm, focused workspace.</p>
          <form className="search-box" onSubmit={searchVideos}><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search videos, tutorials, topics..."/><button type="submit" disabled={loadingVideos}>{loadingVideos?'Searching':'Search YouTube'} <span>↗</span></button></form>
          <div className="quick-tags"><span>Try:</span>{['AI tools','Web development','Learn English','Technology'].map(t=><button key={t} onClick={()=>{setQuery(t); setTimeout(()=>document.getElementById('search-submit')?.click(),0)}}>{t}</button>)}</div>
        </div>
        <div className="section-head"><div><div className="section-kicker">VIDEO DISCOVERY</div><h2>{videos.length?'Search results':'Your next discovery'}</h2></div><span className="muted">{videos.length?`${videos.length} videos found`:'Search YouTube to get started'}</span></div>
        {videoError && <div className="error-box">{videoError}</div>}
        {loadingVideos && <div className="loading-grid">{[1,2,3,4].map(x=><div className="skeleton" key={x}/>)}</div>}
        {!loadingVideos && videos.length>0 && <div className="video-grid">{videos.map(v=><article className="video-card" key={v.id}><button className="thumb" onClick={()=>setActiveVideo(v.id)}><img src={v.thumbnail} alt=""/><span className="play"><Play fill="currentColor" size={19}/></span></button><div className="video-info"><h3>{v.title}</h3><p>{v.channel}</p><small>{new Date(v.publishedAt).toLocaleDateString()}</small><a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">Watch on YouTube <ExternalLink size={13}/></a></div></article>)}</div>}
        {!loadingVideos && !videos.length && <div className="empty-discover"><div className="empty-icon"><Youtube size={27}/></div><h3>Your learning journey starts here</h3><p>Search a topic above to discover videos from YouTube.</p><div className="feature-row"><div><Search size={17}/><b>Find videos</b><small>Search tutorials and ideas</small></div><div><Bot size={17}/><b>Ask AI</b><small>Understand what you discover</small></div><div><Sparkles size={17}/><b>Create faster</b><small>Turn ideas into action</small></div></div></div>}
        {activeVideo && <div className="modal-backdrop" onClick={()=>setActiveVideo(null)}><div className="video-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setActiveVideo(null)}>×</button><iframe src={`https://www.youtube-nocookie.com/embed/${activeVideo}?autoplay=1`} title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen/></div></div>}
      </div> : <div className="content chat-content"><div className="chat-heading"><div className="ai-orb"><Sparkles size={22}/></div><div><div className="section-kicker">YOUR AI COMPANION</div><h1>What can I help you with?</h1><p>Ask questions, learn skills, brainstorm ideas, or get work done.</p></div><button className="clear-btn" onClick={newChat}><Trash2 size={15}/> Clear chat</button></div>
        <div className="chat-panel">{messages.length===0 ? <div className="chat-welcome"><div className="welcome-symbol"><Bot size={30}/></div><h2>Start with a question</h2><p>Your AI assistant is ready when you are.</p><div className="prompt-cards">{starterPrompts.map(p=><button key={p} onClick={()=>sendMessage(p)}><Sparkles size={15}/>{p}<span>↗</span></button>)}</div></div> : <div className="messages">{messages.map((m,i)=><div className={`message ${m.role}`} key={i}><div className="message-avatar">{m.role==='assistant'?<Sparkles size={16}/>: 'U'}</div><div className="message-body"><b>{m.role==='assistant'?'Omni AI':'You'}</b><p>{m.content}</p></div></div>)}{sending&&<div className="message assistant"><div className="message-avatar"><Sparkles size={16}/></div><div className="typing"><i/><i/><i/></div></div>}<div ref={endRef}/></div>}{chatError&&<div className="error-box chat-error">{chatError}</div>}
          <form className="composer" onSubmit={e=>{e.preventDefault();sendMessage();}}><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage();}}} placeholder="Message Omni AI..." rows={2}/><div className="composer-foot"><span>AI can make mistakes. Check important information.</span><button disabled={sending||!prompt.trim()} aria-label="Send message"><Send size={17}/></button></div></form>
        </div><div className="chat-hint">Powered by your configured AI provider · Your API key stays on the server</div>
      </div>}
    </section>
  </main>;
}
