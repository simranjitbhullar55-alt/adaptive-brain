// src/lib/api.js
// All Claude calls go through /api/chat (our local proxy).
// The API key NEVER touches the browser.

export async function streamClaude(system, messages, onChunk) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',   // fast + cheap
      max_tokens: 900,
      system,
      messages,
    }),
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`API error ${res.status}: ${text}`)
  }

  const reader = res.body.getReader()
  const dec = new TextDecoder()
  let full = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    for (const line of dec.decode(value).split('\n')) {
      if (!line.startsWith('data:')) continue
      const d = line.slice(5).trim()
      try {
        const j = JSON.parse(d)
        if (j.delta?.text) { full += j.delta.text; onChunk(full) }
      } catch { /* partial JSON line, skip */ }
    }
  }

  return full
}

// Convenience: single user message
export async function askClaude(system, userMsg, onChunk, history = []) {
  return streamClaude(system, [...history, { role: 'user', content: userMsg }], onChunk)
}
