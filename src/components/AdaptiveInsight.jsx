// src/components/AdaptiveInsight.jsx
// ★ WOW FEATURE: after 3+ sessions, AI analyses your personal learning pattern
// and gives a single actionable insight. Uses <100 tokens. Fast via Haiku.

import { useState, useCallback } from 'react'
import { askClaude } from '../lib/api.js'
import { buildPatternAnalysisSystem } from '../lib/prompts.js'
import { C } from '../lib/constants.js'

export default function AdaptiveInsight({ sessions }) {
  const [insight, setInsight] = useState('')
  const [loading, setLoading] = useState(false)
  const [shown,   setShown]   = useState(false)

  const analyse = useCallback(async () => {
    if (loading || sessions.length < 2) return
    setLoading(true); setInsight(''); setShown(true)

    // Compact summary of sessions to minimise tokens
    const summary = sessions.slice(0, 10).map(s =>
      `Topic: ${(s.topic || s.inputSnippet || 'unknown').slice(0, 40)} | Mode: ${s.mode} | Profile: ${s.profile}${s.score != null ? ` | Score: ${s.score}%` : ''}`
    ).join('\n')

    const system = buildPatternAnalysisSystem()
    try {
      await askClaude(system, `My study sessions:\n${summary}`, p => setInsight(p))
    } catch {
      setInsight('Could not analyse pattern right now. Try again after a few more sessions.')
    } finally { setLoading(false) }
  }, [sessions, loading])

  if (sessions.length < 2) return null

  return (
    <div style={{ marginTop: 20, borderRadius: 18, overflow: 'hidden', border: `1.5px solid rgba(99,102,241,0.2)` }}>
      {/* Trigger row */}
      <button onClick={shown ? () => setShown(false) : analyse} style={{
        width: '100%', padding: '14px 20px', background: 'linear-gradient(135deg,rgba(99,102,241,0.06),rgba(139,92,246,0.04))',
        border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
      }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: `linear-gradient(135deg,${C.indigo},${C.violet})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0, boxShadow: '0 3px 10px rgba(99,102,241,0.25)' }}>🧠</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.indigo }}>Your Learning Pattern</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginTop: 1 }}>
            {sessions.length} sessions analysed — tap to see your AI insight
          </div>
        </div>
        <div style={{ fontSize: 18, color: 'var(--color-text-tertiary)', transition: 'transform 0.2s', transform: shown ? 'rotate(90deg)' : 'rotate(0deg)' }}>›</div>
      </button>

      {/* Insight panel */}
      {shown && (
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--color-border-tertiary)', background: 'var(--color-background-secondary)' }}>
          {/* Session history pills */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
            {sessions.slice(0, 8).map((s, i) => (
              <div key={i} style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20, background: C.iL, color: C.indigo, border: `1px solid ${C.iB}` }}>
                {s.mode} · {(s.topic || s.inputSnippet || 'topic').slice(0, 18)}
              </div>
            ))}
          </div>

          {/* AI insight */}
          {loading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', color: 'var(--color-text-secondary)', fontSize: 14 }}>
              <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(99,102,241,0.3)', borderTopColor: C.indigo, animation: 'spin 0.7s linear infinite' }} />
              Analysing your learning pattern...
            </div>
          )}

          {insight && !loading && (
            <div style={{ background: C.iL, border: `1px solid ${C.iB}`, borderRadius: 12, padding: '14px 16px' }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: C.indigo, marginBottom: 8 }}>Your AI Insight</div>
              <div style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--color-text-primary)', whiteSpace: 'pre-wrap' }}>{insight}</div>
            </div>
          )}

          {!loading && !insight && (
            <button onClick={analyse} style={{ padding: '10px 20px', borderRadius: 10, background: `linear-gradient(135deg,${C.indigo},${C.violet})`, color: '#fff', border: 'none', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
              Analyse my learning pattern →
            </button>
          )}
        </div>
      )}
    </div>
  )
}
