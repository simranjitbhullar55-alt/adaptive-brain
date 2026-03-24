// src/components/Prose.jsx
import { C } from '../lib/constants.js'

export default function Prose({ text }) {
  if (!text) return null
  return (
    <div style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--color-text-primary)' }}>
      {text.split('\n').map((line, i) => {
        if (!line.trim()) return <div key={i} style={{ height: 8 }} />
        const html = line
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>')
        if (line.startsWith('# '))   return <h1 key={i} style={{ fontSize: 21, fontWeight: 300, margin: '0 0 14px', fontFamily: "'Fraunces',serif" }} dangerouslySetInnerHTML={{ __html: html.slice(2) }} />
        if (line.startsWith('## '))  return <h2 key={i} style={{ fontSize: 17, fontWeight: 400, margin: '18px 0 7px', fontFamily: "'Fraunces',serif" }} dangerouslySetInnerHTML={{ __html: html.slice(3) }} />
        if (line.startsWith('### ')) return <h3 key={i} style={{ fontSize: 14, fontWeight: 600, margin: '14px 0 4px' }} dangerouslySetInnerHTML={{ __html: html.slice(4) }} />
        if (line.match(/^[-•] /))    return <div key={i} style={{ display: 'flex', gap: 9, marginBottom: 5 }}><span style={{ color: C.indigo, flexShrink: 0, marginTop: 3 }}>◦</span><span dangerouslySetInnerHTML={{ __html: html.slice(2) }} /></div>
        if (line.match(/^\d+\. /))   return <div key={i} style={{ display: 'flex', gap: 9, marginBottom: 5 }}><span style={{ color: C.indigo, fontWeight: 600, minWidth: 18, flexShrink: 0 }}>{line.match(/^\d+/)[0]}.</span><span dangerouslySetInnerHTML={{ __html: html.replace(/^\d+\. /, '') }} /></div>
        if (/^[🎮✅⏱🎯⚡]/.test(line)) return <div key={i} style={{ padding: '10px 14px', margin: '5px 0', background: C.iL, borderRadius: 11, border: `1px solid ${C.iB}`, fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: html }} />
        return <p key={i} style={{ margin: '0 0 7px' }} dangerouslySetInnerHTML={{ __html: html }} />
      })}
    </div>
  )
}
