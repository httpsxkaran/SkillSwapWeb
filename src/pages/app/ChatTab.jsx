import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SWAP_REQUESTS = [
  { id: 1, name: 'Aryan Kapoor', initials: 'AK', color: '#C9A84C', message: 'I can teach you Guitar if you help me with Python basics!', skill_offer: 'Guitar', skill_want: 'Python', time: '2m ago', status: 'pending' },
  { id: 2, name: 'Sofia Rao', initials: 'SR', color: '#E85D75', message: 'Would love to swap Figma for React knowledge. Interested?', skill_offer: 'Figma', skill_want: 'React', time: '1h ago', status: 'pending' },
]

const CHATS = [
  { id: 1, name: 'Priya Mehta', initials: 'PM', color: '#5B8DEF', lastMsg: 'When can we schedule the first session?', time: '10m ago', unread: 2 },
  { id: 2, name: 'Kabir Tiwari', initials: 'KT', color: '#5DC8A5', lastMsg: 'Thanks for the React tips! 🙏', time: '2h ago', unread: 0 },
  { id: 3, name: 'Meera Sharma', initials: 'MS', color: '#B07FD4', lastMsg: "I'll send you the lesson plan tomorrow", time: 'Yesterday', unread: 0 },
]

const DEMO_MESSAGES = [
  { id: 1, from: 'other', text: 'Hey! I saw you offer React. I can teach you guitar in exchange!', time: '10:24 AM' },
  { id: 2, from: 'me', text: 'That sounds amazing! I have been wanting to learn guitar for years 🎸', time: '10:26 AM' },
  { id: 3, from: 'other', text: 'Perfect! I have 5 years experience. When can we start?', time: '10:27 AM' },
  { id: 4, from: 'me', text: 'How about this weekend? Saturday afternoon?', time: '10:28 AM' },
  { id: 5, from: 'other', text: 'When can we schedule the first session?', time: '10:30 AM' },
]

export default function ChatTab() {
  const [view, setView] = useState('list') // 'list' | 'requests' | 'chat'
  const [activeChat, setActiveChat] = useState(null)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState(DEMO_MESSAGES)
  const [requests, setRequests] = useState(SWAP_REQUESTS)
  const [requestView, setRequestView] = useState('requests')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = () => {
    if (!message.trim()) return
    setMessages(prev => [...prev, { id: Date.now(), from: 'me', text: message, time: 'Now' }])
    setMessage('')
  }

  const handleRequest = (id, action) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: action } : r))
  }

  if (view === 'chat' && activeChat) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Chat header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 14 }}>
          <button onClick={() => setView('list')} style={{ background: 'none', border: 'none', color: '#7A7670', cursor: 'pointer', fontSize: 18, lineHeight: 1 }}>←</button>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: activeChat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: '#080808' }}>{activeChat.initials}</div>
          <div>
            <div style={{ fontSize: 15, color: '#F0EDE8', fontWeight: 500 }}>{activeChat.name}</div>
            <div style={{ fontSize: 11, color: '#5DC8A5' }}>● Active now</div>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {messages.map(msg => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              style={{ display: 'flex', justifyContent: msg.from === 'me' ? 'flex-end' : 'flex-start' }}
            >
              <div style={{
                maxWidth: '75%', padding: '10px 14px',
                background: msg.from === 'me' ? '#C9A84C' : '#1a1a1a',
                color: msg.from === 'me' ? '#080808' : '#F0EDE8',
                fontSize: 13, lineHeight: 1.5,
                border: msg.from === 'me' ? 'none' : '1px solid rgba(255,255,255,0.07)',
              }}>
                <p style={{ margin: 0 }}>{msg.text}</p>
                <p style={{ margin: '4px 0 0', fontSize: 10, opacity: 0.6, textAlign: 'right' }}>{msg.time}</p>
              </div>
            </motion.div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 10 }}>
          <input value={message} onChange={e => setMessage(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            style={{ flex: 1, padding: '11px 14px', background: '#111111', border: '1px solid rgba(255,255,255,0.08)', color: '#F0EDE8', fontSize: 13, outline: 'none', fontFamily: 'DM Sans, sans-serif' }}
          />
          <motion.button onClick={sendMessage} whileHover={{ backgroundColor: '#E8C96A' }} whileTap={{ scale: 0.95 }}
            style={{ padding: '11px 18px', background: '#C9A84C', border: 'none', color: '#080808', fontSize: 16, cursor: 'pointer' }}>→</motion.button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Tab switcher */}
      <div style={{ padding: '20px 20px 0' }}>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontWeight: 400, color: '#F0EDE8', marginBottom: 16 }}>Messages</h2>
        <div style={{ display: 'flex', gap: 0, marginBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          {['list', 'requests'].map(t => (
            <button key={t} onClick={() => setView(t)}
              style={{ flex: 1, padding: '10px 0', background: 'none', border: 'none', borderBottom: view === t ? '2px solid #C9A84C' : '2px solid transparent', color: view === t ? '#C9A84C' : '#7A7670', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s', marginBottom: -1 }}
            >{t === 'list' ? 'Chats' : `Requests ${requests.filter(r=>r.status==='pending').length > 0 ? `(${requests.filter(r=>r.status==='pending').length})` : ''}`}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
        <AnimatePresence mode="wait">
          {view === 'list' ? (
            <motion.div key="chats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {CHATS.map((chat, i) => (
                <motion.div key={chat.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                  onClick={() => { setActiveChat(chat); setView('chat') }}
                  style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}
                >
                  <div style={{ position: 'relative' }}>
                    <div style={{ width: 44, height: 44, borderRadius: '50%', background: chat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, color: '#080808' }}>{chat.initials}</div>
                    {chat.unread > 0 && <div style={{ position: 'absolute', top: -2, right: -2, width: 16, height: 16, borderRadius: '50%', background: '#C9A84C', fontSize: 9, color: '#080808', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{chat.unread}</div>}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ fontSize: 14, color: '#F0EDE8', fontWeight: chat.unread ? 600 : 400 }}>{chat.name}</span>
                      <span style={{ fontSize: 11, color: '#7A7670' }}>{chat.time}</span>
                    </div>
                    <div style={{ fontSize: 12, color: '#7A7670', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{chat.lastMsg}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div key="requests" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {requests.map((req, i) => (
                <motion.div key={req.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  style={{ background: '#111111', border: `1px solid ${req.status === 'pending' ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.06)'}`, padding: '18px', marginBottom: 12 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: req.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, color: '#080808' }}>{req.initials}</div>
                    <div>
                      <div style={{ fontSize: 14, color: '#F0EDE8', marginBottom: 2 }}>{req.name}</div>
                      <div style={{ fontSize: 11, color: '#7A7670' }}>{req.time}</div>
                    </div>
                    {req.status !== 'pending' && (
                      <span style={{ marginLeft: 'auto', fontSize: 11, padding: '4px 10px', background: req.status === 'accepted' ? 'rgba(93,200,165,0.15)' : 'rgba(226,75,74,0.15)', color: req.status === 'accepted' ? '#5DC8A5' : '#E24B4A', letterSpacing: '0.08em', textTransform: 'uppercase', border: `1px solid ${req.status === 'accepted' ? 'rgba(93,200,165,0.3)' : 'rgba(226,75,74,0.3)'}` }}>
                        {req.status}
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: 13, color: '#B8B3AA', marginBottom: 12, lineHeight: 1.6 }}>{req.message}</p>

                  <div style={{ display: 'flex', gap: 8, marginBottom: req.status === 'pending' ? 14 : 0 }}>
                    <span style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', color: '#C9A84C' }}>Offers: {req.skill_offer}</span>
                    <span style={{ fontSize: 11, color: '#7A7670', alignSelf: 'center' }}>↔</span>
                    <span style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#B8B3AA' }}>Wants: {req.skill_want}</span>
                  </div>

                  {req.status === 'pending' && (
                    <div style={{ display: 'flex', gap: 10 }}>
                      <motion.button whileHover={{ backgroundColor: '#5DC8A5', color: '#080808' }} whileTap={{ scale: 0.96 }}
                        onClick={() => handleRequest(req.id, 'accepted')}
                        style={{ flex: 1, padding: '10px', background: 'transparent', border: '1px solid rgba(93,200,165,0.4)', color: '#5DC8A5', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s' }}>
                        ✓ Accept
                      </motion.button>
                      <motion.button whileHover={{ backgroundColor: '#E24B4A', color: '#fff' }} whileTap={{ scale: 0.96 }}
                        onClick={() => handleRequest(req.id, 'declined')}
                        style={{ flex: 1, padding: '10px', background: 'transparent', border: '1px solid rgba(226,75,74,0.4)', color: '#E24B4A', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s' }}>
                        ✕ Decline
                      </motion.button>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
