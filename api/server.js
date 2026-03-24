// api/server.js  –  tiny Node proxy so the API key never reaches the browser
// Run with:  node api/server.js
// Requires:  npm install express cors dotenv  (one-time)

import express from 'express'
import cors from 'cors'
import { createRequire } from 'module'
import { config } from 'dotenv'
import https from 'https'

config()                          // loads .env → process.env.ANTHROPIC_API_KEY

const app  = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:4173'] }))
app.use(express.json({ limit: '2mb' }))

// ── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ ok: true }))

// ── Main proxy endpoint ───────────────────────────────────────────────────────
app.post('/api/chat', (req, res) => {
  const { model, max_tokens, system, messages, stream } = req.body

  // Token budget guard — keep demo costs low
  const safeMaxTokens = Math.min(max_tokens || 800, 1000)

  const body = JSON.stringify({
    model: model || 'claude-haiku-4-5-20251001',   // Haiku = fast + cheap for demo
    max_tokens: safeMaxTokens,
    stream: true,
    system,
    messages,
  })

  const options = {
    hostname: 'api.anthropic.com',
    path: '/v1/messages',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'anthropic-version': '2023-06-01',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
    },
  }

  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')

  const apiReq = https.request(options, (apiRes) => {
    apiRes.on('data', chunk => res.write(chunk))
    apiRes.on('end', () => res.end())
  })

  apiReq.on('error', (err) => {
    console.error('Anthropic API error:', err.message)
    res.status(500).end()
  })

  apiReq.write(body)
  apiReq.end()
})

app.listen(PORT, () =>
  console.log(`\n✅  Adaptive Brain proxy running on http://localhost:${PORT}\n`)
)
