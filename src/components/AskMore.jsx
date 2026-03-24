// src/components/AskMore.jsx
import { useState, useRef, useEffect, useCallback } from 'react'
import { askClaude } from '../lib/api.js'
import { buildFollowUpSystem } from '../lib/prompts.js'
import { C } from '../lib/constants.js'

const SUGGESTIONS = [
  'Explain the main concept in simpler terms.',
  'What are the top 3 things to remember for an exam?',
  'Give me a real-world example of this.',
]

export default function AskMore({ originalContent, profile }) {
  const [open, setOpen]       = useState(false)
  const [input, setInput]     = useState('')
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [typing, setTyping]   = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history, typing, open])

  const ask = useCallback(async (questionOverride) => {
    const q = (questionOverride ?? input).trim()
    if (!q || loading) return
    setInput('')
    const apiHistory = history.map(m => ({ role: m.role, content: m.content }))
    setHistory(h => [...h, { role: 'user', content: q }])
    setLoading(true); setTyping('')

    const system = buildFollowUpSystem(originalContent, profile)
    try {
      let answer = ''
      await askClaude(system, q, p => { answer = p; setTyping(p) }, apiHistory)
      setHistory(h => [...h, { role: 'assistant', content: answer }])
    } catch {
      setHistory(h => [...h, { role: 'assistant', content: 'Something went wrong. Please try again.' }])
    } finally { setLoading(false); setTyping('') }
  }, [input, loading, history, originalContent, profile])

  if (!open) return (
    <button onClick={() => setOpen(true)} style={{
      width: '100%', marginTop: 20, padding: '14px 20px', borderRadius: 16,
      border: '1.5px dashed rgba(139,92,246,0.28)', background: 'rgba(139,92,246,0.03)',
      cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14,
      transition: 'all 0.2s',
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = '#8b5cf6'; e.currentTarget.style.background = 'rgba(139,92,246,0.07)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.28)'; e.currentTarget.style.background = 'rgba(139,92,246,0.03)' }}
    >
      <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>💬</div>
      <div style={{ textAlign: 'left' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#8b5cf6' }}>Ask questions about this content</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginTop: 1 }}>Curious? Confused? I'm here.</div>
      </div>
      <div style={{ marginLeft: 'auto', fontSize: 18, color: 'var(--color-text-tertiary)' }}>›</div>
    </button>
  )

  return (
    <div style={{ marginTop: 20, border: `1.5px solid ${C.vB}`, borderRadius: 18, background: 'var(--color-background-secondary)', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '13px 18px', borderBottom: '1px solid var(--color-border-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(139,92,246,0.04)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>💬</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)' }}>Ask about this content</span>
          {history.length > 0 && (
            <span style={{ fontSize: 11, background: C.vL, color: C.violet, padding: '2px 8px', borderRadius: 20, fontWeight: 700 }}>
              {Math.floor(history.length / 2)} Q
            </span>
          )}
        </div>
        <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)', fontSize: 20, lineHeight: 1, padding: 0 }}>×</button>
      </div>

      {/* Messages */}
      <div style={{ maxHeight: 320, overflowY: 'auto', padding: '16px 18px' }}>
        {history.length === 0 && (
          <div style={{ textAlign: 'center', padding: '16px 0 8px' }}>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 12 }}>Try one of these or ask your own:</p>
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => ask(s)} style={{
                display: 'block', width: '100%', margin: '6px 0', padding: '9px 14px',
                borderRadius: 10, border: '1px solid var(--color-border-secondary)',
                background: 'transparent', color: 'var(--color-text-secondary)',
                fontSize: 13, cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#8b5cf6'; e.currentTarget.style.color = '#8b5cf6' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border-secondary)'; e.currentTarget.style.color = 'var(--color-text-secondary)' }}
              >"{s}"</button>
            ))}
          </div>
        )}

        {history.map((m, i) => (
          <div key={i} style={{ display: 'flex', gap: 9, marginBottom: 12, flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
            <div style={{ width: 26, height: 26, borderRadius: 7, flexShrink: 0, background: m.role === 'user' ? C.iL : C.vL, border: `1px solid ${m.role === 'user' ? C.iB : C.vB}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>
              {m.role === 'user' ? '👤' : '◎'}
            </div>
            <div style={{ maxWidth: '80%', padding: '9px 13px', borderRadius: 11, background: m.role === 'user' ? C.iL : 'var(--color-background-primary)', border: `1px solid ${m.role === 'user' ? C.iB : 'var(--color-border-tertiary)'}`, fontSize: 14, lineHeight: 1.65, color: 'var(--color-text-primary)' }}>
              {m.content}
            </div>
          </div>
        ))}

        {loading && !typing && (
          <div style={{ display: 'flex', gap: 9, marginBottom: 12 }}>
            <div style={{ width: 26, height: 26, borderRadius: 7, background: C.vL, border: `1px solid ${C.vB}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>◎</div>
            <div style={{ padding: '10px 14px', borderRadius: 11, background: 'var(--color-background-primary)', border: '1px solid var(--color-border-tertiary)', display: 'flex', gap: 4, alignItems: 'center' }}>
              {[0, 1, 2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#8b5cf6', animation: `waveBar 0.6s ${i * 0.15}s ease-in-out infinite` }} />)}
            </div>
          </div>
        )}

        {typing && (
          <div style={{ display: 'flex', gap: 9, marginBottom: 12 }}>
            <div style={{ width: 26, height: 26, borderRadius: 7, background: C.vL, border: `1px solid ${C.vB}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>◎</div>
            <div style={{ maxWidth: '80%', padding: '9px 13px', borderRadius: 11, background: 'var(--color-background-primary)', border: '1px solid var(--color-border-tertiary)', fontSize: 14, lineHeight: 1.65, color: 'var(--color-text-primary)' }}>{typing}</div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '11px 14px', borderTop: '1px solid var(--color-border-tertiary)', display: 'flex', gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && !e.shiftKey && ask()}
          placeholder="Ask anything about this content..." disabled={loading}
          style={{ flex: 1, padding: '9px 13px', borderRadius: 10, border: '1.5px solid var(--color-border-secondary)', background: 'var(--color-background-primary)', fontSize: 14, color: 'var(--color-text-primary)', fontFamily: 'inherit', outline: 'none', transition: 'border 0.15s' }}
          onFocus={e => e.target.style.borderColor = '#8b5cf6'}
          onBlur={e => e.target.style.borderColor = 'var(--color-border-secondary)'}
        />
        <button onClick={() => ask()} disabled={loading || !input.trim()} style={{
          padding: '9px 15px', borderRadius: 10, border: 'none',
          background: input.trim() && !loading ? 'linear-gradient(135deg,#8b5cf6,#6366f1)' : 'var(--color-border-secondary)',
          color: input.trim() && !loading ? '#fff' : 'var(--color-text-tertiary)',
          cursor: input.trim() && !loading ? 'pointer' : 'not-allowed', fontSize: 16, fontWeight: 700,
        }}>↑</button>
      </div>
    </div>
  )
}
