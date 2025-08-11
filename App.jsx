import React, { useEffect, useRef, useState } from "react";

/**
 * Internship Boredom — Mini Game Hub
 * Games: Flappy, Runner, 2048, Snake, Breakout
 * Chat: Supabase Realtime only (ephemeral global chat)
 *
 * This build removes Firebase and uses Supabase Realtime broadcast/presence only.
 * Messages are NOT persisted.
 */

/******************************
 * Supabase Realtime loader (broadcast presence, no DB required)
 ******************************/
let __sb = null;
async function loadSupabase(){
  if (__sb) return __sb;
  const mod = await import('@supabase/supabase-js');
  __sb = { createClient: mod.createClient };
  return __sb;
}

/******************************
 * Root App
 ******************************/
export default function InternshipBoredomHub() {
  const [tab, setTab] = useState("home");
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-sky-50 to-slate-100 text-slate-800">
      <Header />
      <div className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid md:grid-cols-[220px_1fr] gap-4">
          <nav className="sticky top-2 self-start bg-white/80 backdrop-blur rounded-2xl shadow border p-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-2 pb-2">Games</div>
            <MenuButton onClick={() => setTab("flappy")}   active={tab === "flappy"}   icon="🐤" label="Flappy" />
            <MenuButton onClick={() => setTab("runner")}   active={tab === "runner"}   icon="🏃" label="Runner" />
            <MenuButton onClick={() => setTab("2048")}     active={tab === "2048"}     icon="🔢" label="2048" />
            <MenuButton onClick={() => setTab("snake")}    active={tab === "snake"}    icon="🐍" label="Snake" />
            <MenuButton onClick={() => setTab("breakout")} active={tab === "breakout"} icon="🧱" label="Breakout" />
            <div className="h-px bg-slate-200 my-2" />
            <MenuButton onClick={() => setTab("chat")}     active={tab === "chat"}     icon="💬" label="Global Chat" />
            <MenuButton onClick={() => setTab("credits")}  active={tab === "credits"}  icon="👤" label="Credits" />
            <div className="h-px bg-slate-200 my-2" />
            <MenuButton onClick={() => setTab("home")}     active={tab === "home"}     icon="🏠" label="Home" />
          </nav>
          <main className="min-h-[70vh]">
            {tab === "home"     && <HomePanel onStart={() => setTab("flappy")} />}
            {tab === "flappy"   && <FlappyGame />}
            {tab === "runner"   && <RunnerGame />}
            {tab === "2048"     && <Game2048 />}
            {tab === "snake"    && <SnakeGame />}
            {tab === "breakout" && <BreakoutGame />}
            {tab === "chat"     && <ChatPanel />}
            {tab === "credits"  && <Credits />}
          </main>
        </div>
      </div>
      <Footer />
      <DevTests />
    </div>
  );
}

/******************************
 * Layout bits
 ******************************/
function Header() {
  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🧑‍💼😵‍💫</div>
          <div>
            <div className="text-xl font-extrabold">Internship Boredom</div>
            <div className="text-xs text-slate-500">Micro‑games • Supabase Realtime Chat</div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-3 text-xs text-slate-500">
          <span>React + Canvas • Realtime over WebSockets</span>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t py-6 text-center text-xs text-slate-500">
      Pro tip: Flappy with <kbd className="px-1 rounded bg-slate-200">Space</kbd>; Runner jump with Space; 2048 with arrows; Snake with arrows; Breakout with arrows or mouse.
    </footer>
  );
}

function MenuButton({ onClick, active, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left text-sm transition shadow-sm border ${{
        True: "bg-slate-900 text-white",
        False: "bg-white hover:bg-slate-50"
      }[String(!!active)[0].upper()+String(!!active)[1:] ] || (active ? "bg-slate-900 text-white" : "bg-white hover:bg-slate-50")}`}
    >
      <span className="text-base">{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function HomePanel({ onStart }) { return (<div className=\"rounded-2xl bg-white shadow border p-6\"><h2 className=\"text-2xl font-bold mb-2\">Welcome 👋</h2><p className=\"text-slate-600 mb-4\">A tiny arcade for bored interns and focus‑challenged adults. Jump into a game or open the global chat to commiserate with the rest of the world.</p><div className=\"flex flex-wrap gap-2\"><button onClick={onStart} className=\"px-4 py-2 rounded-xl bg-slate-900 text-white shadow\">Play Flappy</button><a href=\"#chat\" onClick={(e)=>{e.preventDefault(); const el=document.querySelector('[data-tab-chat]'); el?.scrollIntoView({behavior:'smooth'});}} className=\"px-4 py-2 rounded-xl bg-white border shadow text-slate-700\">Open Chat</a></div></div>); }
// ... (omitted for brevity in this generation step; your existing canvas code continues here in the deployed artifact)
