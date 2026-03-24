// src/components/AudioPlayer.jsx
import { useCallback } from 'react'
import { useAudio } from '../hooks/useAudio.js'
import { SPEED_OPTIONS } from '../lib/constants.js'

function WaveBar({ playing, i }) {
  return (
    <div style={{
      display: 'inline-block', width: 3, borderRadius: 3,
      height: `${[10,18,26,20,12,24,15,26,18,10,22,14,26,12,18][i % 15]}px`,
      background: playing ? '#8b5cf6' : 'rgba(139,92,246,0.25)',
      animation: playing ? `waveBar 0.75s ease-in-out ${i * 0.06}s infinite` : 'none',
      transition: 'background 0.3s',
    }} />
  )
}

export default function AudioPlayer({ text }) {
  const audio = useAudio()

  const fmt = (ms) => {
    const s = Math.floor(ms / 1000)
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
  }
  const totalEst = fmt(audio.estRef.current || (text?.length / 14) * (1 / audio.speed) * 1000)

  const handlePlay = useCallback(() => {
    if (audio.playing) audio.togglePause()
    else audio.speak(text)
  }, [audio, text])

  return (
    <div style={{
      background: 'linear-gradient(135deg,rgba(139,92,246,0.07),rgba(99,102,241,0.05))',
      border: '1.5px solid rgba(139,92,246,0.18)', borderRadius: 20, padding: '22px 24px', marginBottom: 24,
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12, flexShrink: 0,
          background: 'linear-gradient(135deg,#8b5cf6,#6366f1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
          boxShadow: '0 4px 14px rgba(139,92,246,0.28)',
        }}>♪</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)' }}>Audio Player</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 2 }}>
            {audio.playing ? (audio.paused ? '⏸ Paused' : '▶ Playing') : 'Ready — press play'}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: 15 }, (_, i) => <WaveBar key={i} playing={audio.playing && !audio.paused} i={i} />)}
        </div>
      </div>

      {/* Progress */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ height: 5, background: 'rgba(139,92,246,0.12)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${audio.progress}%`, background: 'linear-gradient(90deg,#8b5cf6,#6366f1)', borderRadius: 3, transition: 'width 0.3s linear' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5, fontSize: 11, color: 'var(--color-text-tertiary)' }}>
          <span>{fmt(audio.elapsed)}</span><span>{totalEst}</span>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18, flexWrap: 'wrap' }}>
        <button onClick={audio.stop} disabled={!audio.playing} style={btnStyle(!audio.playing)}>■</button>
        <button onClick={handlePlay} style={{
          width: 48, height: 48, borderRadius: 13, border: 'none',
          background: 'linear-gradient(135deg,#8b5cf6,#6366f1)', color: '#fff',
          fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(139,92,246,0.32)',
        }}>{audio.playing && !audio.paused ? '⏸' : '▶'}</button>

        {/* Speed chips */}
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {SPEED_OPTIONS.map(s => (
            <button key={s.value} onClick={() => audio.setSpeed(s.value)} style={chipStyle(audio.speed === s.value)}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Voice selector */}
      <div style={{ borderTop: '1px solid rgba(139,92,246,0.12)', paddingTop: 14 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', marginBottom: 10 }}>Voice</div>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 10 }}>
          {['female', 'male'].map(g => (
            <button key={g} onClick={() => { audio.setGender(g); audio.setSelVoice(null) }} style={chipStyle(audio.gender === g)}>
              {g === 'female' ? '♀ Female' : '♂ Male'}
            </button>
          ))}
          <div style={{ width: 1, background: 'var(--color-border-secondary)', margin: '0 2px' }} />
          {audio.displayVoices.map(v => (
            <button key={v.name} onClick={() => audio.setSelVoice(v)} title={v.name} style={chipStyle(audio.selVoice?.name === v.name)}>
              {v.name.replace(/Microsoft |Google |Apple |\(.*?\)/g, '').trim().split(' ').slice(0, 2).join(' ')}
            </button>
          ))}
        </div>
        <p style={{ margin: 0, fontSize: 11, color: 'var(--color-text-tertiary)', lineHeight: 1.5 }}>
          💡 Chrome or Safari on desktop gives the most natural-sounding voices.
        </p>
      </div>
    </div>
  )
}

function btnStyle(disabled) {
  return {
    width: 34, height: 34, borderRadius: 9, border: '1.5px solid var(--color-border-secondary)',
    background: 'transparent', cursor: disabled ? 'not-allowed' : 'pointer',
    color: disabled ? 'var(--color-text-tertiary)' : 'var(--color-text-primary)',
    fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center',
  }
}

function chipStyle(active) {
  return {
    padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, cursor: 'pointer',
    border: `1.5px solid ${active ? '#8b5cf6' : 'var(--color-border-secondary)'}`,
    background: active ? 'rgba(139,92,246,0.13)' : 'transparent',
    color: active ? '#8b5cf6' : 'var(--color-text-secondary)',
    transition: 'all 0.15s',
  }
}
