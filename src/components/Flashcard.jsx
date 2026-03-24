// src/components/Flashcard.jsx
import { useState } from 'react'
import { C } from '../lib/constants.js'

export default function Flashcard({ card, index, total }) {
  const [flipped, setFlipped] = useState(false)
  const diff = {
    easy:   { c: C.emerald, bg: C.eL, border: C.eB },
    medium: { c: C.amber,   bg: C.aL, border: 'rgba(245,158,11,0.22)' },
    hard:   { c: C.rose,    bg: C.rL, border: 'rgba(244,63,94,0.22)' },
  }
  const d = diff[card.difficulty] || diff.medium

  return (
    <div style={{ perspective: 1000, cursor: 'pointer', userSelect: 'none' }} onClick={() => setFlipped(f => !f)}>
      <div style={{
        position: 'relative', width: '100%', minHeight: 170,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.5s cubic-bezier(.4,0,.2,1)',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}>
        {/* Front */}
        <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', background: C.iL, border: `1.5px solid ${C.iB}`, borderRadius: 18, padding: '22px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: C.indigo, textTransform: 'uppercase' }}>{index + 1} / {total}</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: d.c, background: d.bg, padding: '3px 9px', borderRadius: 20 }}>{card.difficulty}</span>
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--color-text-primary)', margin: '14px 0' }}>{card.q}</p>
          <p style={{ fontSize: 12, color: 'var(--color-text-tertiary)', margin: 0 }}>Tap to reveal →</p>
        </div>
        {/* Back */}
        <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background: C.eL, border: `1.5px solid ${C.eB}`, borderRadius: 18, padding: '22px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: C.emerald, textTransform: 'uppercase' }}>Answer</span>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--color-text-primary)', margin: '14px 0 0' }}>{card.a}</p>
          <p style={{ fontSize: 12, color: 'var(--color-text-tertiary)', margin: '10px 0 0' }}>← Tap to flip back</p>
        </div>
      </div>
    </div>
  )
}
