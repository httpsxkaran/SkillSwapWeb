import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'

export default function ProfileTab() {
  const { user, logout } = useApp()
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(true)
  const [visibility, setVisibility] = useState(true)

  const initials = user?.username ? user.username.slice(0, 2).toUpperCase() : (user?.name?.slice(0, 2).toUpperCase() || 'SK')
  const avatarColor = user?.avatarColor || '#C9A84C'

  const SETTINGS = [
    { label: 'Push Notifications', value: notifications, toggle: () => setNotifications(v => !v) },
    { label: 'Profile Visible', value: visibility, toggle: () => setVisibility(v => !v) },
    { label: 'Dark Mode', value: darkMode, toggle: () => setDarkMode(v => !v) },
  ]

  return (
    <div style={{ padding: '20px', overflowY: 'auto', height: '100%' }}>
      {/* Profile card */}
      <div style={{ background: '#111111', border: '1px solid rgba(201,168,76,0.15)', padding: '28px 24px', marginBottom: 24, textAlign: 'center' }}>
        <motion.div
          style={{ width: 80, height: 80, borderRadius: '50%', background: avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 600, color: '#080808', margin: '0 auto 16px', fontFamily: 'Cormorant Garamond, serif' }}
          whileHover={{ scale: 1.05 }}
        >{initials}</motion.div>

        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 400, color: '#F0EDE8', marginBottom: 4 }}>
          {user?.name || 'SkillSwapper'}
        </h2>
        <p style={{ fontSize: 12, color: '#C9A84C', letterSpacing: '0.1em', marginBottom: 6 }}>
          @{user?.username || 'username'}
        </p>
        <p style={{ fontSize: 12, color: '#7A7670', marginBottom: 16 }}>{user?.location || 'India'}</p>
        {user?.bio && <p style={{ fontSize: 13, color: '#B8B3AA', lineHeight: 1.6, marginBottom: 16 }}>{user.bio}</p>}

        {/* Stats row */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {[{ n: user?.skillsOffer?.length || 3, l: 'Offering' }, { n: user?.skillsWant?.length || 3, l: 'Wanting' }, { n: 3, l: 'Swaps' }].map(s => (
            <div key={s.l} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, color: '#C9A84C' }}>{s.n}</div>
              <div style={{ fontSize: 10, color: '#7A7670', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 14 }}>Settings</div>
        {SETTINGS.map(s => (
          <div key={s.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <span style={{ fontSize: 14, color: '#B8B3AA' }}>{s.label}</span>
            <div onClick={s.toggle} style={{ width: 44, height: 24, borderRadius: 12, background: s.value ? 'rgba(201,168,76,0.3)' : 'rgba(255,255,255,0.08)', border: `1px solid ${s.value ? 'rgba(201,168,76,0.5)' : 'rgba(255,255,255,0.1)'}`, cursor: 'pointer', position: 'relative', transition: 'all 0.3s' }}>
              <motion.div animate={{ x: s.value ? 22 : 2 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                style={{ position: 'absolute', top: 2, width: 18, height: 18, borderRadius: '50%', background: s.value ? '#C9A84C' : '#555' }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Menu items */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#7A7670', marginBottom: 14 }}>Account</div>
        {['Edit Profile', 'Change Password', 'Privacy Settings', 'Help & Support', 'Rate the App'].map(item => (
          <div key={item} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '13px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.paddingLeft = '6px'}
            onMouseLeave={e => e.currentTarget.style.paddingLeft = '0px'}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '13px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer', transition: 'padding 0.2s' }}
          >
            <span style={{ fontSize: 14, color: '#B8B3AA' }}>{item}</span>
            <span style={{ color: '#7A7670', fontSize: 12 }}>→</span>
          </div>
        ))}
      </div>

      {/* Logout */}
      <motion.button
        whileHover={{ backgroundColor: 'rgba(226,75,74,0.15)', borderColor: 'rgba(226,75,74,0.5)', color: '#E24B4A' }}
        whileTap={{ scale: 0.97 }}
        onClick={logout}
        style={{ width: '100%', padding: '14px', background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: '#7A7670', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', transition: 'all 0.25s' }}
      >Sign Out</motion.button>
    </div>
  )
}
