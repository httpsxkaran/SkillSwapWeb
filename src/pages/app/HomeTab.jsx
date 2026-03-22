import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { useApp } from '../../context/AppContext'

const PEOPLE = [
  { name: 'Priya Mehta',   initials: 'PM', color: '#5B8DEF', location: 'Bangalore', offers: ['React', 'TypeScript'],       wants: ['Guitar', 'French'],       rating: 4.9, match: 97 },
  { name: 'Aryan Kapoor',  initials: 'AK', color: '#C9A84C', location: 'Delhi',     offers: ['Guitar', 'Music Production'], wants: ['Python', 'Data Science'], rating: 5.0, match: 94 },
  { name: 'Sofia Rao',     initials: 'SR', color: '#E85D75', location: 'Mumbai',    offers: ['Graphic Design', 'Figma'],    wants: ['React', 'SEO'],           rating: 4.8, match: 91 },
  { name: 'Kabir Tiwari',  initials: 'KT', color: '#5DC8A5', location: 'Jaipur',   offers: ['Yoga', 'Meditation'],         wants: ['Web Dev', 'Figma'],       rating: 5.0, match: 88 },
  { name: 'Meera Sharma',  initials: 'MS', color: '#B07FD4', location: 'Chennai',   offers: ['Japanese', 'French'],         wants: ['Photography', 'Drawing'], rating: 4.9, match: 85 },
  { name: 'Dev Patel',     initials: 'DP', color: '#EF8B4A', location: 'Hyderabad', offers: ['Video Editing', 'After Effects'], wants: ['ML', 'Python'],      rating: 4.7, match: 82 },
  { name: 'Ananya Verma',  initials: 'AV', color: '#E85D75', location: 'Pune',      offers: ['Finance', 'Excel'],           wants: ['Photography', 'Design'],  rating: 4.8, match: 79 },
  { name: 'Rajan Joshi',   initials: 'RJ', color: '#5B8DEF', location: 'Delhi',     offers: ['Photography', 'Lightroom'],   wants: ['Coding', 'Finance'],      rating: 4.6, match: 76 },
]

export default function HomeTab({ desktop }) {
  const { user } = useApp()

  useEffect(() => {
    gsap.fromTo('.match-card',
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out', delay: 0.1 }
    )
  }, [])

  return (
    <div>
      {/* Header */}
      {!desktop && (
        <div style={{ padding: '20px 20px 0', marginBottom: 20 }}>
          <p style={{ fontSize: 12, color: '#7A7670', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Good evening</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, fontWeight: 400, color: '#F0EDE8' }}>
            {user?.username ? `@${user.username}` : user?.name || 'Welcome back'}
          </h1>
        </div>
      )}

      {/* Banner */}
      <div style={{ marginBottom: 28, padding: desktop ? '20px 24px' : '16px 20px', background: 'rgba(201,168,76,0.07)', border: '1px solid rgba(201,168,76,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 11, color: '#C9A84C', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 3 }}>✦ Top matches today</div>
          <div style={{ fontSize: 14, color: '#B8B3AA' }}>8 people match your skills perfectly</div>
        </div>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 44, color: '#C9A84C', lineHeight: 1 }}>8</div>
      </div>

      {/* Grid on desktop, list on mobile */}
      {desktop ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 16 }}>
          {PEOPLE.map((p, i) => <PersonCard key={p.name} p={p} i={i} desktop />)}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '0 20px 20px' }}>
          {PEOPLE.map((p, i) => <PersonCard key={p.name} p={p} i={i} />)}
        </div>
      )}
    </div>
  )
}

function PersonCard({ p, i, desktop }) {
  return (
    <motion.div className="match-card"
      whileHover={{ y: -3, borderColor: 'rgba(201,168,76,0.3)' }}
      transition={{ duration: 0.2 }}
      style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.06)', padding: desktop ? '20px 24px' : '18px 20px', display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer', opacity: 0 }}
    >
      {/* Avatar */}
      <div style={{ width: desktop ? 52 : 48, height: desktop ? 52 : 48, borderRadius: '50%', background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 600, color: '#080808', flexShrink: 0 }}>{p.initials}</div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 3 }}>
          <span style={{ fontSize: 15, fontWeight: 500, color: '#F0EDE8' }}>{p.name}</span>
          <span style={{ fontSize: 11, color: '#C9A84C', letterSpacing: '0.05em', background: 'rgba(201,168,76,0.1)', padding: '2px 8px', border: '1px solid rgba(201,168,76,0.2)' }}>{p.match}% match</span>
        </div>
        <div style={{ fontSize: 11, color: '#7A7670', marginBottom: 10 }}>{p.location} · {p.rating}★</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          {p.offers.map(s => (
            <span key={s} style={{ fontSize: 10, padding: '3px 8px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)', color: '#C9A84C' }}>{s}</span>
          ))}
          <span style={{ fontSize: 10, color: '#555' }}>→</span>
          {p.wants.map(s => (
            <span key={s} style={{ fontSize: 10, padding: '3px 8px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#B8B3AA' }}>{s}</span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.button
        whileHover={{ backgroundColor: '#C9A84C', color: '#080808' }}
        whileTap={{ scale: 0.95 }}
        onClick={e => e.stopPropagation()}
        style={{ flexShrink: 0, padding: '9px 18px', background: 'transparent', border: '1px solid rgba(201,168,76,0.4)', color: '#C9A84C', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s' }}
      >Swap</motion.button>
    </motion.div>
  )
}
