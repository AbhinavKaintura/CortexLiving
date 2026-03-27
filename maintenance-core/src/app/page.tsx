'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const MODULES = [
  {
    icon: '📞',
    tag: 'AI Agent',
    title: 'Smart Call System',
    desc: 'AI picks up when the manager is busy, logs every conversation automatically.',
    color: '#00e5cc',
    href: '#',
  },
  {
    icon: '🔧',
    tag: 'Maintenance',
    title: 'Fix It Fast',
    desc: 'Log issues and auto-route them to the right technician in seconds.',
    color: '#ff6b35',
    href: '#',
  },
  {
    icon: '💳',
    tag: 'Payments',
    title: 'Rent & Bills',
    desc: 'Pay rent, split costs — Razorpay powered, zero friction.',
    color: '#fbbf24',
    href: '#',
  },
  {
    icon: '✨',
    tag: 'Social Hub',
    title: 'Vibe Zone',
    desc: 'Food, friends, games, parties — your social life, upgraded.',
    color: '#f472b6',
    href: '/vibe-zone',
    highlight: true,
  },
]

const STATS = [
  { value: '2 min', label: 'Avg complaint resolution' },
  { value: '₹0', label: 'Missed rental payments' },
  { value: '4×', label: 'Faster maintenance' },
  { value: '100%', label: 'Vibe guaranteed' },
]

export default function HomePage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <main style={{ background: 'var(--bg)', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>

      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1.1rem 3rem',
        background: 'rgba(7,9,13,0.88)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em', color: 'var(--cyan)' }}>
          Cortex<span style={{ color: 'var(--text)' }}>Living</span>
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {['AI Agent', 'Maintenance', 'Payments'].map(item => (
            <a key={item} href="#modules" style={{ color: 'var(--muted)', fontSize: '0.82rem', textDecoration: 'none', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 500 }}>
              {item}
            </a>
          ))}
          <Link href="/vibe-zone" style={{
            background: 'var(--cyan)', color: 'var(--bg)',
            padding: '0.5rem 1.3rem', borderRadius: '7px',
            fontFamily: 'Syne, sans-serif', fontWeight: 700,
            fontSize: '0.85rem', textDecoration: 'none',
            transition: 'opacity 0.2s',
          }}>
            Vibe Zone ✨
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section ref={heroRef} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '7rem 2rem 5rem',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* mouse-follow glow */}
        <div style={{
          position: 'fixed',
          left: mousePos.x - 300,
          top: mousePos.y - 300,
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(0,229,204,0.06) 0%, transparent 65%)',
          pointerEvents: 'none',
          transition: 'left 0.15s ease, top 0.15s ease',
          zIndex: 0,
        }} />

        {/* grid bg */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(0,229,204,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,204,0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 75%)',
        }} />

        {/* floating orbs */}
        <div className="animate-float" style={{
          position: 'absolute', top: '15%', left: '8%',
          width: 180, height: 180,
          background: 'radial-gradient(circle, rgba(0,229,204,0.07), transparent 70%)',
          borderRadius: '50%', filter: 'blur(20px)',
        }} />
        <div className="animate-float delay-300" style={{
          position: 'absolute', bottom: '20%', right: '6%',
          width: 220, height: 220,
          background: 'radial-gradient(circle, rgba(244,114,182,0.07), transparent 70%)',
          borderRadius: '50%', filter: 'blur(25px)',
        }} />

        {/* badge */}
        <div className="animate-fade-up" style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          background: 'rgba(0,229,204,0.07)', border: '1px solid var(--border)',
          borderRadius: 100, padding: '0.4rem 1.1rem',
          fontSize: '0.75rem', color: 'var(--cyan)',
          letterSpacing: '0.08em', textTransform: 'uppercase',
          marginBottom: '2rem', position: 'relative', zIndex: 1,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--cyan)', animation: 'pulse-dot 2s infinite', display: 'inline-block' }} />
          Smart PG Management Platform
        </div>

        {/* h1 */}
        <h1 className="animate-fade-up delay-100" style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: 'clamp(3.2rem, 9vw, 7rem)',
          lineHeight: 0.92, letterSpacing: '-0.04em',
          marginBottom: '1.6rem', position: 'relative', zIndex: 1,
        }}>
          The PG That<br />
          <span className="shimmer-text">Actually Works</span>
        </h1>

        <p className="animate-fade-up delay-200" style={{
          maxWidth: 500, fontSize: '1.05rem', color: 'var(--muted)',
          lineHeight: 1.75, marginBottom: '3rem',
          fontWeight: 300, position: 'relative', zIndex: 1,
        }}>
          AI-powered calls, instant maintenance, seamless payments, and a community that makes PG life actually worth living.
        </p>

        {/* CTA buttons */}
        <div className="animate-fade-up delay-300" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <Link href="/vibe-zone" style={{
            background: 'var(--cyan)', color: 'var(--bg)',
            padding: '1rem 2.5rem', borderRadius: '10px',
            fontFamily: 'Syne, sans-serif', fontWeight: 700,
            fontSize: '1.05rem', textDecoration: 'none',
            boxShadow: '0 0 40px rgba(0,229,204,0.25)',
            transition: 'all 0.25s',
          }}>
            Explore Vibe Zone ✨
          </Link>
          <a href="#modules" style={{
            background: 'transparent', color: 'var(--text)',
            padding: '1rem 2.5rem', borderRadius: '10px',
            border: '1px solid var(--border-white)',
            fontFamily: 'Syne, sans-serif', fontWeight: 600,
            fontSize: '1.05rem', textDecoration: 'none',
          }}>
            See All Features →
          </a>
        </div>

        {/* scroll hint */}
        <div className="animate-fade-up delay-500" style={{
          position: 'absolute', bottom: '2.5rem',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
          color: 'var(--muted)', fontSize: '0.75rem', letterSpacing: '0.1em',
        }}>
          <span>SCROLL</span>
          <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--cyan), transparent)' }} />
        </div>
      </section>

      {/* STATS BAR */}
      <div style={{
        background: 'var(--bg2)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '2.5rem 3rem',
      }}>
        <div style={{
          maxWidth: 1000, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1px',
        }}>
          {STATS.map((s, i) => (
            <div key={i} style={{
              textAlign: 'center', padding: '0 2rem',
              borderRight: i < 3 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: 'var(--cyan)', letterSpacing: '-0.03em' }}>
                {s.value}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.3rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* MODULES */}
      <section id="modules" style={{ padding: '7rem 3rem', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--cyan)', marginBottom: '0.8rem' }}>
              ✦ Platform Modules
            </div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 2.8rem)', letterSpacing: '-0.03em' }}>
              Everything Your PG Needs
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.2rem' }}>
            {MODULES.map((m, i) => (
              <Link key={i} href={m.href} style={{
                textDecoration: 'none', color: 'inherit',
                display: 'block',
              }}>
                <div style={{
                  background: m.highlight ? `rgba(244,114,182,0.04)` : 'var(--bg3)',
                  border: `1px solid ${m.highlight ? 'rgba(244,114,182,0.3)' : 'var(--border)'}`,
                  borderTop: `3px solid ${m.color}`,
                  borderRadius: '14px',
                  padding: '2rem',
                  transition: 'all 0.25s',
                  cursor: 'pointer',
                  height: '100%',
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '2rem' }}>{m.icon}</span>
                    {m.highlight && (
                      <span style={{
                        background: 'rgba(244,114,182,0.12)',
                        border: '1px solid rgba(244,114,182,0.3)',
                        color: '#f472b6', fontSize: '0.7rem',
                        padding: '0.25rem 0.7rem', borderRadius: 100,
                        fontWeight: 600, letterSpacing: '0.06em',
                      }}>
                        ✦ YOUR SECTION
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: m.color, fontWeight: 600, marginBottom: '0.5rem' }}>
                    {m.tag}
                  </div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.6rem' }}>
                    {m.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.65 }}>{m.desc}</p>
                  {m.highlight && (
                    <div style={{ marginTop: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#f472b6', fontSize: '0.85rem', fontWeight: 600 }}>
                      Enter Vibe Zone →
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BIG CTA to vibe zone */}
      <section style={{ padding: '6rem 3rem', textAlign: 'center', background: 'var(--bg2)', borderTop: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', bottom: '-80px', left: '50%', transform: 'translateX(-50%)',
          width: 700, height: 350,
          background: 'radial-gradient(ellipse, rgba(244,114,182,0.08), transparent 65%)',
          pointerEvents: 'none',
        }} />
        <div style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#f472b6', marginBottom: '1rem' }}>
          ✦ High Value Innovation
        </div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '-0.04em', marginBottom: '1.2rem', lineHeight: 1 }}>
          Your PG has a<br /><span style={{ color: '#f472b6' }}>Social Life Now</span>
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '1rem', marginBottom: '2.5rem', maxWidth: 460, margin: '0 auto 2.5rem' }}>
          Food orders, game nights, friend matching, party planning — all in one place for PG residents.
        </p>
        <Link href="/vibe-zone" style={{
          display: 'inline-block',
          background: 'linear-gradient(135deg, #f472b6, #8b5cf6)',
          color: '#fff', padding: '1.1rem 3rem',
          borderRadius: '12px',
          fontFamily: 'Syne, sans-serif', fontWeight: 700,
          fontSize: '1.1rem', textDecoration: 'none',
          boxShadow: '0 0 50px rgba(244,114,182,0.3)',
        }}>
          Enter Vibe Zone ✨
        </Link>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: '1.8rem 3rem',
        borderTop: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        fontSize: '0.8rem', color: 'var(--muted)',
      }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'var(--cyan)' }}>
          Cortex<span style={{ color: 'var(--text)' }}>Living</span>
        </div>
        <div>Next.js 14 · FastAPI · Vapi.ai · Razorpay · Supabase</div>
        <div style={{ color: 'var(--cyan)' }}>Hackathon Build 🚀</div>
      </footer>
    </main>
  )
}
