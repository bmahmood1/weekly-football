"use client";

import { useState } from "react";

type Goal = { id: number; side: "home" | "away"; minute: string };
type Note = { id: number; text: string; time: string };

export default function Home() {
  const [home, setHome] = useState("Blue");
  const [away, setAway] = useState("Orange");
  const [goals, setGoals] = useState<Goal[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [note, setNote] = useState("");
  const [minute, setMinute] = useState("00:00");
  const [video, setVideo] = useState("");
  const homeScore = goals.filter(g => g.side === "home").length;
  const awayScore = goals.filter(g => g.side === "away").length;

  function addGoal(side: "home" | "away") {
    setGoals(current => [...current, { id: Date.now(), side, minute }]);
  }
  function addNote() {
    if (!note.trim()) return;
    setNotes(current => [{ id: Date.now(), text: note.trim(), time: new Date().toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"}) }, ...current]);
    setNote("");
  }
  const youtubeId = video.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([A-Za-z0-9_-]{11})/)?.[1];

  return <main className="shell">
    <header className="topbar"><div className="brand"><span className="ball">⚽</span><div><strong>WEEKLY FOOTBALL</strong><small>THE MATCHDAY HUB</small></div></div><span className="badge">PRIVATE CLUB</span></header>
    <section className="intro"><p className="eyebrow">MATCHDAY • LIVE CENTRE</p><h1>Game on<span>.</span></h1><p>Scores, moments and match memories — all in one place.</p></section>
    <section className="scorecard">
      <div className="matchmeta"><span>THIS WEEK’S MATCH</span><span className="live"><i/> LIVE SCORE DEMO</span></div>
      <div className="score">
        <div className="team"><div className="crest blue">B</div><strong>{home}</strong><small>HOME</small></div>
        <div className="numbers"><b>{homeScore}</b><em>:</em><b>{awayScore}</b></div>
        <div className="team"><div className="crest orange">O</div><strong>{away}</strong><small>AWAY</small></div>
      </div>
      <div className="controls">
        <button onClick={() => addGoal("home")}>＋ GOAL: {home.toUpperCase()}</button>
        <button onClick={() => addGoal("away")}>＋ GOAL: {away.toUpperCase()}</button>
      </div>
      <p className="hint">Set the match clock below before recording a goal.</p>
      <label className="field-label" htmlFor="clock">MATCH CLOCK</label>
      <input id="clock" className="clock" value={minute} onChange={e => setMinute(e.target.value)} placeholder="e.g. 23:15"/>
    </section>
    <div className="grid">
      <section className="panel"><div className="panelhead"><div><p className="eyebrow">THE TIMELINE</p><h2>Key moments</h2></div><span className="count">{goals.length} EVENTS</span></div>
        {goals.length === 0 ? <p className="empty">No goals yet. Record the first one above.</p> : <div className="eventlist">{goals.slice().reverse().map(g => <div className="event" key={g.id}><span className="eventicon">⚽</span><div><strong>GOAL — {g.side === "home" ? home : away}</strong><small>Match clock: {g.minute}</small></div><b>{g.minute}</b></div>)}</div>}
      </section>
      <section className="panel"><div className="panelhead"><div><p className="eyebrow">SIDELINE CHAT</p><h2>Match notes</h2></div></div>
        <div className="noteform"><textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Add a match note..." rows={3}/><button onClick={addNote}>POST NOTE ↗</button></div>
        {notes.length === 0 ? <p className="empty">Tactics, banter and memorable moments go here.</p> : <div className="notelist">{notes.map(n => <div className="noteitem" key={n.id}><p>{n.text}</p><small>{n.time}</small></div>)}</div>}
      </section>
    </div>
    <section className="panel video-panel"><div className="panelhead"><div><p className="eyebrow">THE REPLAY</p><h2>Match footage</h2></div><span className="count">YOUTUBE</span></div>
      <div className="videoform"><input value={video} onChange={e => setVideo(e.target.value)} placeholder="Paste this week’s YouTube link"/><span>Paste a YouTube URL to preview the footage.</span></div>
      {youtubeId ? <div className="video"><iframe src={`https://www.youtube-nocookie.com/embed/${youtubeId}`} title="Match footage" allowFullScreen/></div> : <div className="videoplace"><span>▶</span><p>Match highlights will appear here</p></div>}
    </section>
    <footer>WEEKLY FOOTBALL <span>BUILT FOR MATCHDAY</span></footer>
    <p className="disclaimer">Prototype preview: changes currently live only in this browser and reset on refresh. Shared access, admin controls and permanent live sync are added in the next build stage.</p>
  </main>;
}
