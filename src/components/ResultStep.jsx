// src/components/ResultStep.jsx
import { useState } from 'react'
import { MODES, C } from '../lib/constants.js'
import AudioPlayer from './AudioPlayer.jsx'
import AskMore from './AskMore.jsx'
import Flashcard from './Flashcard.jsx'
import QuizView from './QuizView.jsx'
import Prose from './Prose.jsx'

export default function ResultStep({ mode, setMode, profile, result, parsed, inputText, xp, onAddXP, onBack, onRegenerate, onNewSession }) {
  const [fcIdx, setFcIdx] = useState(0)
  const mod = MODES.find(m => m.id === mode)

  const isCards = mode === 'flashcards' && parsed && Array.isArray(parsed)
  const isQuiz  = mode === 'quiz'       && parsed && Array.isArray(parsed)

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 20 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', fontSize: 22, padding: 0 }}>←</button>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: 19, fontFamily: "'Fraunces',serif", fontWeight: 300, color: 'var(--color-text-primary)' }}>{mod.label}</h1>
          <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--color-text-secondary)' }}>
            {profile} profile · {new Date().toLocaleDateString()}
          </p>
        </div>
        {xp > 0 && (
          <div style={{ background: C.iL, border: `1.5px solid ${C.iB}`, borderRadius: 20, padding: '4px 12px', fontSize: 13, fontWeight: 700, color: C.indigo }}>
            ⚡ {xp} XP
          </div>
        )}
        <button onClick={onNewSession} style={{ padding: '6px 12px', borderRadius: 9, border: '1.5px solid var(--color-border-secondary)', background: 'transparent', color: 'var(--color-text-secondary)', fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>
          New session
        </button>
      </div>

      {/* Mode switcher pills */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 18, flexWrap: 'wrap' }}>
        {MODES.map(m => (
          <button key={m.id} onClick={() => { setMode(m.id); onRegenerate() }} style={{
            padding: '5px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer',
            border: `1.5px solid ${mode === m.id ? m.color : 'var(--color-border-secondary)'}`,
            background: mode === m.id ? `${m.color}12` : 'transparent',
            color: mode === m.id ? m.color : 'var(--color-text-secondary)', transition: 'all 0.15s',
          }}>{m.icon} {m.label}</button>
        ))}
      </div>

      {/* ── Result card ── */}
      <div style={{ background: 'var(--color-background-secondary)', border: '1px solid var(--color-border-tertiary)', borderRadius: 19, padding: '24px' }}>

        {/* AUDIO MODE */}
        {mode === 'audio' && result && (
          <>
            <AudioPlayer text={result} />
            <div style={{ borderTop: '1px solid var(--color-border-tertiary)', paddingTop: 20 }}>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', margin: '0 0 12px' }}>Script</p>
              <Prose text={result} />
            </div>
          </>
        )}

        {/* FLASHCARDS */}
        {isCards && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-secondary)' }}>Card {fcIdx + 1} of {parsed.length}</span>
              <div style={{ display: 'flex', gap: 7 }}>
                <NavBtn onClick={() => setFcIdx(i => Math.max(0, i - 1))} disabled={fcIdx === 0}>←</NavBtn>
                <NavBtn onClick={() => setFcIdx(i => Math.min(parsed.length - 1, i + 1))} disabled={fcIdx === parsed.length - 1}>→</NavBtn>
              </div>
            </div>
            <Flashcard key={fcIdx} card={parsed[fcIdx]} index={fcIdx} total={parsed.length} />
            <div style={{ display: 'flex', gap: 5, justifyContent: 'center', marginTop: 13 }}>
              {parsed.map((_, i) => (
                <div key={i} onClick={() => setFcIdx(i)} style={{ width: i === fcIdx ? 20 : 7, height: 7, borderRadius: 4, background: i === fcIdx ? C.indigo : 'var(--color-border-secondary)', cursor: 'pointer', transition: 'all 0.2s' }} />
              ))}
            </div>
          </div>
        )}

        {/* QUIZ */}
        {isQuiz && <QuizView questions={parsed} onXP={onAddXP} />}

        {/* ALL OTHER MODES (summary, gamified, simplify) */}
        {mode !== 'audio' && !isCards && !isQuiz && result && <Prose text={result} />}

        {/* Fallback if JSON parse failed */}
        {(isCards || isQuiz) && !parsed && result && <Prose text={result} />}
      </div>

      {/* Ask More — always visible */}
      <AskMore
        originalContent={`Original content:\n${inputText}\n\nGenerated study material:\n${result}`}
        profile={profile}
      />

      {/* Action row */}
      <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
        <button onClick={() => navigator.clipboard?.writeText(result)} style={actionBtn}>Copy text</button>
        <button onClick={onRegenerate} style={actionBtn}>Regenerate</button>
        <button onClick={() => { setMode('quiz'); onRegenerate() }} style={{ ...actionBtn, marginLeft: 'auto', background: C.iL, color: C.indigo, border: `1.5px solid ${C.iB}`, fontWeight: 700 }}>
          ? Test myself
        </button>
      </div>
    </div>
  )
}

function NavBtn({ onClick, disabled, children }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ padding: '5px 13px', borderRadius: 8, border: '1.5px solid var(--color-border-secondary)', background: 'transparent', cursor: disabled ? 'not-allowed' : 'pointer', fontSize: 13, color: disabled ? 'var(--color-text-tertiary)' : 'var(--color-text-secondary)' }}>
      {children}
    </button>
  )
}

const actionBtn = {
  padding: '9px 16px', borderRadius: 10, border: '1.5px solid var(--color-border-secondary)',
  background: 'transparent', color: 'var(--color-text-secondary)', fontSize: 13, fontWeight: 500, cursor: 'pointer',
}
