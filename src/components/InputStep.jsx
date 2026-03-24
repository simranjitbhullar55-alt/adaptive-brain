// src/components/InputStep.jsx
import { useState, useRef } from 'react'
import { C } from '../lib/constants.js'

export default function InputStep({ profile, mode, profiles, modes, loading, streaming, error, onGenerate, onBack }) {
  const [inputType, setInputType] = useState('text')
  const [inputText, setInputText] = useState('')
  const fileRef = useRef()

  const prof = profiles.find(p => p.id === profile)
  const mod  = modes.find(m => m.id === mode)

  async function handleFile(e) {
    const f = e.target.files[0]
    if (!f) return
    if (f.type === 'text/plain') {
      setInputText(await f.text())
    } else {
      setInputText(`[File: ${f.name}]\n\nStudy the key concepts from this ${f.type.startsWith('image/') ? 'image' : 'document'}.`)
    }
  }

  function submit() {
    if (inputText.trim().length < 10) return
    onGenerate(inputText)
  }

  return (
    <div>
      {/* Back + badges */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 22 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', fontSize: 22, padding: '2px 0 0', lineHeight: 1 }}>←</button>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: 20, fontFamily: "'Fraunces',serif", fontWeight: 300, color: 'var(--color-text-primary)' }}>
            Add your study content
          </h1>
          <div style={{ display: 'flex', gap: 7, marginTop: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, background: prof.bg, color: prof.color, border: `1px solid ${prof.color}28`, padding: '3px 10px', borderRadius: 20, fontWeight: 600 }}>
              {prof.icon} {prof.label}
            </span>
            <span style={{ fontSize: 12, background: C.iL, color: C.indigo, border: `1px solid ${C.iB}`, padding: '3px 10px', borderRadius: 20, fontWeight: 600 }}>
              {mod.icon} {mod.label}
            </span>
          </div>
        </div>
      </div>

      {/* Input type tabs */}
      <div style={{ display: 'flex', gap: 7, marginBottom: 14 }}>
        {[['text', '📝 Paste text'], ['file', '📎 Upload file'], ['topic', '💡 Just a topic']].map(([t, l]) => (
          <button key={t} onClick={() => setInputType(t)} style={{
            padding: '7px 15px', borderRadius: 22, fontSize: 13, fontWeight: 600, cursor: 'pointer',
            border: `1.5px solid ${inputType === t ? C.indigo : 'var(--color-border-secondary)'}`,
            background: inputType === t ? C.iL : 'transparent',
            color: inputType === t ? C.indigo : 'var(--color-text-secondary)', transition: 'all 0.15s',
          }}>{l}</button>
        ))}
      </div>

      {/* Text area */}
      {inputType === 'text' && (
        <textarea value={inputText} onChange={e => setInputText(e.target.value)}
          placeholder="Paste your lecture notes, textbook passage, or any academic content here…"
          onFocus={e => e.target.style.borderColor = C.indigo}
          onBlur={e => e.target.style.borderColor = 'var(--color-border-secondary)'}
          style={{ width: '100%', minHeight: 220, padding: '15px', borderRadius: 14, border: '1.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', fontSize: 15, lineHeight: 1.75, color: 'var(--color-text-primary)', fontFamily: 'inherit', resize: 'vertical', outline: 'none', boxSizing: 'border-box', transition: 'border 0.2s' }}
        />
      )}

      {/* File drop */}
      {inputType === 'file' && (
        <div onClick={() => fileRef.current.click()}
          onMouseEnter={e => e.currentTarget.style.borderColor = C.indigo}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-border-secondary)'}
          style={{ border: '2px dashed var(--color-border-secondary)', borderRadius: 14, padding: '40px 20px', textAlign: 'center', cursor: 'pointer', background: 'var(--color-background-secondary)', transition: 'all 0.2s' }}>
          <div style={{ fontSize: 36, marginBottom: 9, animation: 'float 3s ease-in-out infinite' }}>📎</div>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--color-text-primary)' }}>Click to upload</p>
          <p style={{ margin: '5px 0 0', fontSize: 13, color: 'var(--color-text-secondary)' }}>Supports .txt · PDF · Images</p>
          <input ref={fileRef} type="file" accept=".txt,.pdf,.png,.jpg,.jpeg" style={{ display: 'none' }} onChange={handleFile} />
          {inputText && <p style={{ marginTop: 12, fontSize: 13, color: C.emerald, fontWeight: 600 }}>✓ Loaded ({inputText.length} chars)</p>}
        </div>
      )}

      {/* Topic input */}
      {inputType === 'topic' && (
        <div>
          <input value={inputText} onChange={e => setInputText(e.target.value)}
            placeholder="e.g. 'Photosynthesis', 'Causes of WW2', 'Newton's laws of motion'…"
            onFocus={e => e.target.style.borderColor = C.indigo}
            onBlur={e => e.target.style.borderColor = 'var(--color-border-secondary)'}
            style={{ width: '100%', padding: '14px 16px', borderRadius: 13, border: '1.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', fontSize: 15, color: 'var(--color-text-primary)', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', transition: 'border 0.2s' }}
          />
          <p style={{ margin: '8px 0 0', fontSize: 12, color: 'var(--color-text-tertiary)' }}>Claude will generate tailored study material on this topic.</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={{ marginTop: 11, padding: '11px 15px', background: 'rgba(244,63,94,0.08)', border: '1.5px solid rgba(244,63,94,0.22)', borderRadius: 11, fontSize: 14, color: '#f43f5e' }}>
          {error}
        </div>
      )}

      {/* Generate button */}
      <button onClick={submit} disabled={loading || inputText.trim().length < 10} style={{
        width: '100%', marginTop: 16, padding: '15px', borderRadius: 14, border: 'none',
        background: loading || inputText.trim().length < 10 ? 'var(--color-border-secondary)' : `linear-gradient(135deg,${C.indigo},#8b5cf6)`,
        color: loading || inputText.trim().length < 10 ? 'var(--color-text-tertiary)' : '#fff',
        fontSize: 15, fontWeight: 700,
        cursor: loading || inputText.trim().length < 10 ? 'not-allowed' : 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        boxShadow: !loading && inputText.trim().length >= 10 ? '0 5px 18px rgba(99,102,241,0.26)' : 'none',
        transition: 'all 0.2s',
      }}>
        {loading
          ? <><Spinner /> Transforming…</>
          : `${mod.icon} Generate ${mod.label}`}
      </button>

      {/* Streaming preview */}
      {loading && streaming && (
        <div style={{ marginTop: 16, padding: '16px 20px', borderRadius: 13, background: 'var(--color-background-secondary)', border: '1px solid var(--color-border-tertiary)' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#8b5cf6', marginBottom: 8, letterSpacing: '0.04em' }}>✨ Adapting for {prof.label}…</div>
          <div style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--color-text-primary)', whiteSpace: 'pre-wrap' }}>{streaming}</div>
        </div>
      )}
    </div>
  )
}

function Spinner() {
  return <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
}
