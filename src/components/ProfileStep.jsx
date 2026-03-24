// src/components/ProfileStep.jsx
import { PROFILES, MODES, C } from '../lib/constants.js'
import AdaptiveInsight from './AdaptiveInsight.jsx'

export default function ProfileStep({ profile, setProfile, mode, setMode, xp, sessions, onContinue }) {
  return (
    <div>
      {/* Hero */}
      <div style={{ marginBottom: 36, textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', width: 58, height: 58, borderRadius: 17,
          background: `linear-gradient(135deg,#8b5cf6,#6366f1)`,
          alignItems: 'center', justifyContent: 'center', fontSize: 26,
          marginBottom: 12, boxShadow: '0 8px 26px rgba(139,92,246,0.26)',
          animation: 'float 3s ease-in-out infinite',
        }}>◎</div>
        <h1 style={{ margin: '0 0 5px', fontSize: 27, fontFamily: "'Fraunces',serif", fontWeight: 300, color: 'var(--color-text-primary)', letterSpacing: '-0.01em' }}>
          The Adaptive Brain
        </h1>
        <p style={{ margin: 0, fontSize: 14, color: 'var(--color-text-secondary)' }}>
          AI study companion built for every kind of learner
        </p>
        {xp > 0 && (
          <div style={{ marginTop: 10, display: 'inline-block', background: C.iL, border: `1.5px solid ${C.iB}`, borderRadius: 20, padding: '4px 14px', fontSize: 13, fontWeight: 700, color: C.indigo }}>
            ⚡ {xp} XP earned
          </div>
        )}
      </div>

      {/* Profile grid */}
      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 11 }}>
        How do you learn best?
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9, marginBottom: 24 }}>
        {PROFILES.map(p => (
          <button key={p.id} onClick={() => setProfile(p.id)} style={{
            padding: '14px 16px', borderRadius: 15,
            border: `2px solid ${profile === p.id ? p.color : 'var(--color-border-secondary)'}`,
            background: profile === p.id ? p.bg : 'var(--color-background-secondary)',
            cursor: 'pointer', textAlign: 'left', transition: 'all 0.18s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 15, color: p.color }}>{p.icon}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>{p.label}</span>
              {profile === p.id && <span style={{ marginLeft: 'auto', fontSize: 10, color: p.color, fontWeight: 700 }}>✓</span>}
            </div>
            <p style={{ margin: 0, fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{p.desc}</p>
          </button>
        ))}
      </div>

      {/* Mode grid */}
      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 11 }}>
        What would you like?
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 9, marginBottom: 24 }}>
        {MODES.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)} style={{
            padding: '14px 10px', borderRadius: 13,
            border: `2px solid ${mode === m.id ? m.color : 'var(--color-border-secondary)'}`,
            background: mode === m.id ? `${m.color}12` : 'var(--color-background-secondary)',
            cursor: 'pointer', textAlign: 'center', transition: 'all 0.18s',
          }}>
            <div style={{ fontSize: 20, marginBottom: 5, color: mode === m.id ? m.color : 'var(--color-text-secondary)' }}>{m.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: mode === m.id ? m.color : 'var(--color-text-primary)', lineHeight: 1.3 }}>{m.label}</div>
          </button>
        ))}
      </div>

      <button onClick={onContinue} style={{
        width: '100%', padding: '15px', borderRadius: 15, border: 'none',
        background: `linear-gradient(135deg,${C.indigo},#8b5cf6)`, color: '#fff',
        fontSize: 15, fontWeight: 700, cursor: 'pointer',
        boxShadow: '0 5px 20px rgba(99,102,241,0.28)', letterSpacing: '0.01em',
      }}>
        Continue — Add Your Content →
      </button>

      {/* Adaptive Insight - wow feature */}
      <AdaptiveInsight sessions={sessions} />

      {/* Session history */}
      {sessions.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 10 }}>
            Recent sessions
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {sessions.slice(0, 5).map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 11, background: 'var(--color-background-secondary)', border: '1px solid var(--color-border-tertiary)' }}>
                <span style={{ fontSize: 14 }}>{MODES.find(m => m.id === s.mode)?.icon || '◎'}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {s.topic || s.inputSnippet || 'Study session'}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>
                    {MODES.find(m => m.id === s.mode)?.label} · {new Date(s.ts).toLocaleDateString()}
                  </div>
                </div>
                {s.score != null && (
                  <span style={{ fontSize: 12, fontWeight: 700, color: s.score >= 80 ? C.emerald : s.score >= 60 ? C.amber : C.rose, background: s.score >= 80 ? C.eL : s.score >= 60 ? C.aL : C.rL, padding: '2px 8px', borderRadius: 20 }}>
                    {s.score}%
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
