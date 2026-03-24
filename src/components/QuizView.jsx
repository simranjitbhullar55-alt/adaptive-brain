// src/components/QuizView.jsx
import { useState } from 'react'
import { C } from '../lib/constants.js'

export default function QuizView({ questions, onXP }) {
  const [cur,     setCur]     = useState(0)
  const [sel,     setSel]     = useState(null)
  const [score,   setScore]   = useState(0)
  const [done,    setDone]    = useState(false)
  const [answers, setAnswers] = useState([])
  const q = questions[cur]

  function choose(i) {
    if (sel !== null) return
    setSel(i)
    const ok = i === q.correct
    if (ok) { setScore(s => s + 1); onXP?.(20) }
    setAnswers(a => [...a, { correct: ok }])
    setTimeout(() => {
      if (cur + 1 >= questions.length) setDone(true)
      else { setCur(c => c + 1); setSel(null) }
    }, 1600)
  }

  if (done) {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div style={{ textAlign: 'center', padding: '28px 16px' }}>
        <div style={{ fontSize: 52, marginBottom: 8 }}>{pct >= 80 ? '🏆' : pct >= 60 ? '📚' : '💪'}</div>
        <div style={{ fontSize: 40, fontFamily: "'Fraunces',serif", fontWeight: 300, color: 'var(--color-text-primary)' }}>{score}/{questions.length}</div>
        <div style={{ fontSize: 16, color: C.indigo, fontWeight: 700, marginBottom: 20 }}>{pct >= 80 ? 'Outstanding!' : pct >= 60 ? 'Good effort!' : 'Keep practising!'}</div>
        <div style={{ display: 'flex', gap: 7, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
          {answers.map((a, i) => (
            <div key={i} style={{ width: 36, height: 36, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, background: a.correct ? C.eL : C.rL, border: `1.5px solid ${a.correct ? C.emerald : C.rose}`, color: a.correct ? C.emerald : C.rose }}>
              {a.correct ? '✓' : '✗'}
            </div>
          ))}
        </div>
        <button onClick={() => { setCur(0); setSel(null); setScore(0); setDone(false); setAnswers([]) }} style={{ padding: '12px 28px', borderRadius: 12, background: `linear-gradient(135deg,${C.indigo},${C.violet})`, color: '#fff', border: 'none', fontSize: 15, fontWeight: 700, cursor: 'pointer', boxShadow: `0 4px 14px rgba(99,102,241,0.28)` }}>
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <span style={{ fontSize: 13, color: 'var(--color-text-secondary)', fontWeight: 500 }}>Question {cur + 1} of {questions.length}</span>
        <span style={{ fontSize: 13, color: C.indigo, fontWeight: 700 }}>⚡ {score * 20} XP</span>
      </div>
      <div style={{ height: 4, background: 'var(--color-border-tertiary)', borderRadius: 2, marginBottom: 20 }}>
        <div style={{ height: '100%', width: `${(cur / questions.length) * 100}%`, background: `linear-gradient(90deg,${C.indigo},${C.violet})`, borderRadius: 2, transition: 'width 0.4s ease' }} />
      </div>
      <p style={{ fontSize: 17, lineHeight: 1.65, fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: 20 }}>{q.question}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {q.options.map((opt, i) => {
          let border = 'var(--color-border-secondary)', bg = 'var(--color-background-secondary)', color = 'var(--color-text-primary)'
          if (sel !== null) {
            if (i === q.correct) { bg = C.eL; border = C.emerald; color = C.emerald }
            else if (i === sel)  { bg = C.rL; border = C.rose;    color = C.rose }
          }
          return (
            <button key={i} onClick={() => choose(i)} style={{ padding: '13px 17px', borderRadius: 12, border: `1.5px solid ${border}`, background: bg, color, textAlign: 'left', fontSize: 15, lineHeight: 1.5, cursor: sel !== null ? 'default' : 'pointer', transition: 'all 0.2s', fontFamily: 'inherit' }}>
              {opt}
            </button>
          )
        })}
      </div>
      {sel !== null && (
        <div style={{ marginTop: 14, padding: '11px 15px', borderRadius: 11, background: C.iL, border: `1px solid ${C.iB}`, fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
          💡 {q.explanation}
        </div>
      )}
    </div>
  )
}
