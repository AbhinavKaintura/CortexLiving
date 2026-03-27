'use client'

import Link from 'next/link'
import { useState } from 'react'

/* ─── DATA ─────────────────────────────────────────── */
const KNOCK_POSTS = [
  { id: 1, avatar: '🧑‍💻', name: 'Arjun M.', room: '204', time: '2 min ago', text: 'Free for chess rn? Floor 2 common room 🎮', color: '#00e5cc', interested: 3, tag: 'Gaming' },
  { id: 2, avatar: '👩‍🎨', name: 'Sneha R.', room: '108', time: '15 min ago', text: 'Ordering from Zomato — anyone want to join? Min 4 people to split delivery 🍕', color: '#ff6b35', interested: 6, tag: 'Food Run' },
  { id: 3, avatar: '🧑‍🏫', name: 'Rohan K.', room: '312', time: '1 hr ago', text: 'Terrace cricket this Sunday 6AM! Need 4 more players. Bats & stumps available 🏏', color: '#8b5cf6', interested: 5, tag: 'Sports' },
]

const TRIBE_MEMBERS = [
  { avatar: '🧑‍💻', name: 'Arjun M.', room: '204', tags: ['Coding', 'Chess', 'Night Owl'], match: 94, color: 'rgba(0,229,204,0.12)' },
  { avatar: '👩‍🎨', name: 'Sneha R.', room: '108', tags: ['Art', 'Movies', 'Foodie'], match: 88, color: 'rgba(244,114,182,0.12)' },
  { avatar: '🧑‍🏫', name: 'Rohan K.', room: '312', tags: ['Cricket', 'Early Bird', 'Gym'], match: 82, color: 'rgba(139,92,246,0.12)' },
  { avatar: '👩‍💻', name: 'Priya S.', room: '215', tags: ['ML', 'Cooking', 'Music'], match: 79, color: 'rgba(251,191,36,0.12)' },
]

const FOOD_OPTIONS = [
  { emoji: '🍕', name: 'Pizza', votes: 7, pct: 64, color: '#00e5cc' },
  { emoji: '🍜', name: 'Noodles', votes: 3, pct: 27, color: '#ff6b35' },
  { emoji: '🥗', name: 'Salad', votes: 1, pct: 9, color: '#5a7070' },
]

const EVENTS = [
  { icon: '🎉', title: 'Rooftop Night', date: 'Sat, 29 Mar', attendees: 12, tag: 'Party', color: '#ff6b35' },
  { icon: '🏏', title: 'Floor Cricket', date: 'Sun, 30 Mar', attendees: 9, tag: 'Sports', color: '#8b5cf6' },
  { icon: '🎬', title: 'Movie Night', date: 'Fri, 4 Apr', attendees: 15, tag: 'Chill', color: '#f472b6' },
  { icon: '♟️', title: 'Chess Tourney', date: 'Mon, 7 Apr', attendees: 8, tag: 'Games', color: '#00e5cc' },
]

const LEADERBOARD = [
  { rank: 1, avatar: '🧑‍🏫', name: 'Rohan K.', points: 1420, badge: '🏆' },
  { rank: 2, avatar: '👩‍🎨', name: 'Sneha R.', points: 1185, badge: '🥈' },
  { rank: 3, avatar: '🧑‍💻', name: 'Arjun M.', points: 980, badge: '🥉' },
  { rank: 4, avatar: '👩‍💻', name: 'Priya S.', points: 730, badge: '' },
  { rank: 5, avatar: '🧑', name: 'You', points: 120, badge: '🆕' },
]

/* ─── SECTION HEADER ─── */
function SectionHeader({ label, title, sub, accent = 'var(--cyan)' }: { label: string; title: React.ReactNode; sub: string; accent?: string }) {
  return (
    <div style={{ marginBottom: '2.5rem' }}>
      <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: accent, fontWeight: 700, marginBottom: '0.6rem' }}>
        ✦ {label}
      </div>
      <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '0.8rem' }}>
        {title}
      </h2>
      <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: 480, fontWeight: 300 }}>{sub}</p>
    </div>
  )
}

/* ─── MAIN ─── */
export default function VibeZonePage() {
  const [voted, setVoted] = useState<number | null>(null)
  const [joined, setJoined] = useState<Record<number, boolean>>({})
  const [activeKnock, setActiveKnock] = useState<Record<number, boolean>>({})
  const [postText, setPostText] = useState('')
  const [posts, setPosts] = useState(KNOCK_POSTS)

  const toggleJoin = (i: number) => setJoined(p => ({ ...p, [i]: !p[i] }))
  const toggleKnock = (id: number) => setActiveKnock(p => ({ ...p, [id]: !p[id] }))

  const handlePostKnock = () => {
    if (!postText.trim()) return
    setPosts(p => [{
      id: Date.now(), avatar: '👤', name: 'You', room: '???',
      time: 'just now', text: postText, color: '#f472b6', interested: 0, tag: 'General'
    }, ...p])
    setPostText('')
  }

  return (
    <main style={{ background: 'var(--bg)', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>

      {/* NAV */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 3rem',
        background: 'rgba(7,9,13,0.92)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid var(--border)',
      }}>
        <Link href="/" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: 'var(--cyan)', textDecoration: 'none', letterSpacing: '-0.02em' }}>
          ← Cortex<span style={{ color: 'var(--text)' }}>Living</span>
        </Link>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#f472b6', letterSpacing: '-0.01em' }}>
          ✨ Vibe Zone
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {['knock', 'food', 'tribe', 'events', 'leaderboard'].map(s => (
            <a key={s} href={`#${s}`} style={{ color: 'var(--muted)', fontSize: '0.78rem', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>
              {s}
            </a>
          ))}
        </div>
      </nav>

      {/* HERO BANNER */}
      <div style={{
        padding: '5rem 3rem 4rem', textAlign: 'center',
        background: 'linear-gradient(180deg, rgba(244,114,182,0.06) 0%, transparent 100%)',
        borderBottom: '1px solid var(--border)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 600, height: 400, background: 'radial-gradient(ellipse, rgba(244,114,182,0.1), transparent 65%)', pointerEvents: 'none' }} />
        <div className="animate-fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(244,114,182,0.08)', border: '1px solid rgba(244,114,182,0.2)', borderRadius: 100, padding: '0.35rem 1rem', fontSize: '0.72rem', color: '#f472b6', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f472b6', animation: 'pulse-dot 2s infinite', display: 'inline-block' }} />
          High Value Innovation
        </div>
        <h1 className="animate-fade-up delay-100" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: '1.2rem' }}>
          The <span style={{ color: '#f472b6' }}>Vibe</span> Zone
        </h1>
        <p className="animate-fade-up delay-200" style={{ color: 'var(--muted)', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto', lineHeight: 1.7, fontWeight: 300 }}>
          Your PG social life — food orders, game nights, new friends, and events. All in one place.
        </p>
      </div>

      {/* ── KNOCK KNOCK ── */}
      <section id="knock" style={{ padding: '5rem 3rem', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'start' }}>
          <div>
            <SectionHeader
              label="Live Community Feed"
              title={<>Knock<br /><span style={{ color: '#f472b6' }}>Knock</span></>}
              sub="Post that you're free right now. Someone's always up for chai, chess, or a food run."
              accent="#f472b6"
            />
            {/* post composer */}
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 12, padding: '1.2rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '0.8rem' }}>What's the plan?</div>
              <textarea
                value={postText}
                onChange={e => setPostText(e.target.value)}
                placeholder="Anyone free right now? ..."
                style={{ width: '100%', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', padding: '0.7rem', fontSize: '0.88rem', resize: 'none', outline: 'none', fontFamily: "'DM Sans', sans-serif", marginBottom: '0.8rem', minHeight: 70 }}
              />
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                {['🎮 Gaming', '🍕 Food', '🏏 Sports', '☕ Chai', '🎬 Movie'].map(tag => (
                  <button key={tag} onClick={() => setPostText(tag + ' — ')} style={{ fontSize: '0.75rem', padding: '0.25rem 0.7rem', borderRadius: 100, border: '1px solid var(--border)', background: 'transparent', color: 'var(--muted)', cursor: 'pointer' }}>
                    {tag}
                  </button>
                ))}
              </div>
              <button onClick={handlePostKnock} style={{ width: '100%', background: '#f472b6', color: '#fff', border: 'none', padding: '0.65rem', borderRadius: 8, fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer' }}>
                Post Knock 🚪
              </button>
            </div>
          </div>

          {/* feed */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {posts.map(p => (
              <div key={p.id} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderLeft: `3px solid ${p.color}`, borderRadius: 12, padding: '1.2rem 1.4rem', transition: 'all 0.2s', cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '1.2rem' }}>{p.avatar}</span>
                  <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{p.name}</span>
                  <span style={{ fontSize: '0.72rem', padding: '0.15rem 0.55rem', borderRadius: 100, background: `${p.color}18`, border: `1px solid ${p.color}40`, color: p.color }}>{p.tag}</span>
                  <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--muted)' }}>{p.time}</span>
                </div>
                <div style={{ fontSize: '0.88rem', lineHeight: 1.55, marginBottom: '0.8rem' }}>{p.text}</div>
                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  <button
                    onClick={() => toggleKnock(p.id)}
                    style={{ fontSize: '0.78rem', padding: '0.3rem 0.9rem', borderRadius: 7, border: `1px solid ${activeKnock[p.id] ? p.color : 'var(--border)'}`, background: activeKnock[p.id] ? `${p.color}18` : 'transparent', color: activeKnock[p.id] ? p.color : 'var(--muted)', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s' }}>
                    {activeKnock[p.id] ? "✓ I'm In!" : "I'm In!"}
                  </button>
                  <button style={{ fontSize: '0.78rem', padding: '0.3rem 0.9rem', borderRadius: 7, border: '1px solid var(--border)', background: 'transparent', color: 'var(--muted)', cursor: 'pointer' }}>
                    👀 {p.interested + (activeKnock[p.id] ? 1 : 0)} interested
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOD ORDERS ── */}
      <section id="food" style={{ padding: '5rem 3rem', background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '4rem', alignItems: 'start' }}>

          {/* mock UI */}
          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.4rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ display: 'flex', gap: 5 }}>
                {['#ff5f57','#ffbd2e','#28c840'].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
              </div>
              <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--muted)' }}>tonight's craving — floor 3</span>
              <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#ff6b35', fontWeight: 600 }}>⏱ 18 min left</span>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--cyan)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem', fontWeight: 600 }}>
                🗳 Tonight's Poll
              </div>
              {FOOD_OPTIONS.map((opt, i) => (
                <div key={i} onClick={() => setVoted(i)} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.8rem', cursor: 'pointer', padding: '0.5rem 0.7rem', borderRadius: 8, background: voted === i ? `${opt.color}10` : 'transparent', border: `1px solid ${voted === i ? opt.color + '40' : 'transparent'}`, transition: 'all 0.2s' }}>
                  <span style={{ minWidth: 110, fontSize: '0.88rem' }}>{opt.emoji} {opt.name}</span>
                  <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${opt.pct}%`, background: opt.color, borderRadius: 3, transition: 'width 0.5s' }} />
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--muted)', minWidth: 50 }}>{opt.votes} votes</span>
                </div>
              ))}
              <div style={{ marginTop: '1.2rem', paddingTop: '1.2rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.78rem', padding: '0.35rem 0.8rem', borderRadius: 7, background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.25)', color: '#fbbf24' }}>🛵 Delivery split ₹15/person</span>
                <span style={{ fontSize: '0.78rem', padding: '0.35rem 0.8rem', borderRadius: 7, background: 'rgba(0,229,204,0.08)', border: '1px solid rgba(0,229,204,0.2)', color: 'var(--cyan)' }}>✓ 10 people joined</span>
              </div>
              {/* nearby stores */}
              <div style={{ marginTop: '1.2rem', paddingTop: '1.2rem', borderTop: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.7rem' }}>Nearby Stores</div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {['🛒 D-Mart', '🥬 BigBasket', '🍕 Zomato', '🛵 Swiggy', '+ 6 more'].map(s => (
                    <span key={s} style={{ fontSize: '0.78rem', padding: '0.3rem 0.7rem', borderRadius: 7, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', cursor: 'pointer' }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <SectionHeader
              label="Group Orders"
              title={<>Order Together,<br /><span style={{ color: '#ff6b35' }}>Save Together</span></>}
              sub="Daily polls, group food orders, split delivery fees. Grocery co-ops where neighbours pick up for the floor."
              accent="#ff6b35"
            />
            <div style={{ background: 'rgba(255,107,53,0.06)', border: '1px solid rgba(255,107,53,0.2)', borderRadius: 10, padding: '1rem 1.2rem', fontSize: '0.85rem', color: '#ff6b35', fontWeight: 500 }}>
              🛵 Average ₹28 saved per person per order
            </div>
          </div>
        </div>
      </section>

      {/* ── FIND YOUR TRIBE ── */}
      <section id="tribe" style={{ padding: '5rem 3rem', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'start' }}>
          <div>
            <SectionHeader
              label="Find Your People"
              title={<>Meet Your<br /><span style={{ color: '#8b5cf6' }}>Tribe</span></>}
              sub="New city? Find people with your vibe in your building — based on interests, not just which floor."
              accent="#8b5cf6"
            />
            <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 10, padding: '1rem 1.2rem', fontSize: '0.85rem', color: '#8b5cf6', fontWeight: 500 }}>
              ✨ New resident? Get matched with a Welcome Buddy on Day 1
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {TRIBE_MEMBERS.map((m, i) => (
              <div key={i} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 12, padding: '1.1rem 1.4rem', display: 'flex', alignItems: 'center', gap: '1.1rem', cursor: 'pointer', transition: 'all 0.2s' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
                  {m.avatar}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.3rem' }}>{m.name} <span style={{ color: 'var(--muted)', fontWeight: 400, fontSize: '0.8rem' }}>· Room {m.room}</span></div>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {m.tags.map(t => (
                      <span key={t} style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', borderRadius: 100, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', color: 'var(--muted)' }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1rem', color: '#8b5cf6' }}>{m.match}%</div>
              </div>
            ))}
            <div style={{ background: 'var(--bg3)', border: '1px dashed var(--border)', borderRadius: 12, padding: '1.1rem 1.4rem', display: 'flex', alignItems: 'center', gap: '1.1rem', opacity: 0.5 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>👤</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>You could be here — fill your profile →</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EVENTS ── */}
      <section id="events" style={{ padding: '5rem 3rem', background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionHeader
            label="Social Calendar"
            title={<>What's On at<br /><span style={{ color: '#fbbf24' }}>Your Building</span></>}
            sub="Floor parties, sports, movie nights — RSVP, split costs, and never miss out."
            accent="#fbbf24"
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
            {EVENTS.map((ev, i) => (
              <div key={i} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderTop: `3px solid ${ev.color}`, borderRadius: 14, padding: '1.5rem', cursor: 'pointer', transition: 'all 0.25s' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>{ev.icon}</div>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.07em', textTransform: 'uppercase', color: ev.color, fontWeight: 600, marginBottom: '0.3rem' }}>{ev.tag}</div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '0.3rem' }}>{ev.title}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '1rem' }}>{ev.date}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>👥 {ev.attendees} going</span>
                  <button
                    onClick={() => toggleJoin(i)}
                    style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem', borderRadius: 7, border: `1px solid ${joined[i] ? ev.color : 'var(--border)'}`, background: joined[i] ? `${ev.color}18` : 'transparent', color: joined[i] ? ev.color : 'var(--muted)', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s' }}>
                    {joined[i] ? '✓ Going' : 'RSVP'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERBOARD ── */}
      <section id="leaderboard" style={{ padding: '5rem 3rem', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <SectionHeader
            label="Building Leaderboard"
            title={<>Who Runs<br /><span style={{ color: '#fbbf24' }}>This Building?</span></>}
            sub="Earn points for helping neighbours, hosting events, and winning tournaments. Top earners get rent discounts and free food."
            accent="#fbbf24"
          />
          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>March 2025</span>
              <span style={{ fontSize: '0.78rem', color: '#fbbf24', fontWeight: 600 }}>🏆 Top 3 get perks</span>
            </div>
            {LEADERBOARD.map((l, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', padding: '1rem 1.5rem', borderBottom: i < 4 ? '1px solid var(--border)' : 'none', background: l.name === 'You' ? 'rgba(244,114,182,0.04)' : 'transparent', transition: 'background 0.2s' }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem', minWidth: 28, color: i === 0 ? '#fbbf24' : i === 1 ? '#e2e8f0' : i === 2 ? '#f97316' : 'var(--muted)' }}>
                  {l.badge || l.rank}
                </div>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                  {l.avatar}
                </div>
                <div style={{ flex: 1, fontWeight: l.name === 'You' ? 700 : 500, fontSize: '0.92rem', color: l.name === 'You' ? '#f472b6' : 'var(--text)' }}>
                  {l.name}
                </div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1rem', color: i < 3 ? '#fbbf24' : 'var(--muted)' }}>
                  {l.points.toLocaleString()} pts
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '1.8rem 3rem', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--muted)' }}>
        <Link href="/" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'var(--cyan)', textDecoration: 'none' }}>
          ← Cortex<span style={{ color: 'var(--text)' }}>Living</span>
        </Link>
        <div>Next.js 14 · FastAPI · Supabase · Razorpay</div>
        <div style={{ color: '#f472b6' }}>Vibe Zone ✨</div>
      </footer>
    </main>
  )
}
