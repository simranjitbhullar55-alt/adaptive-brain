// src/App.jsx  –  orchestrator only, no business logic here
import { useState, useCallback } from 'react'
import { PROFILES, MODES } from './lib/constants.js'
import { buildSystem } from './lib/prompts.js'
import { askClaude } from './lib/api.js'
import { useStore } from './hooks/useStore.js'
import ProfileStep from './components/ProfileStep.jsx'
import InputStep   from './components/InputStep.jsx'
import ResultStep  from './components/ResultStep.jsx'

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
@keyframes fadeUp  { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
@keyframes spin    { to{transform:rotate(360deg)} }
@keyframes float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
@keyframes waveBar { 0%,100%{transform:scaleY(0.25)} 50%{transform:scaleY(1)} }
.fade-up { animation: fadeUp 0.36s cubic-bezier(.16,1,.3,1) both; }
`

export default function App() {
  const { store, update, recordSession, addXP } = useStore()

  const [step,      setStep]      = useState('profile')
  const [inputText, setInputText] = useState('')
  const [loading,   setLoading]   = useState(false)
  const [streaming, setStreaming] = useState('')
  const [result,    setResult]    = useState('')
  const [parsed,    setParsed]    = useState(null)
  const [error,     setError]     = useState('')

  const { profile, mode, xp, sessions } = store

  const setProfile = useCallback(v => update({ profile: v }), [update])
  const setMode    = useCallback(v => update({ mode: v }),    [update])

  const generate = useCallback(async (text) => {
    if (!text?.trim() || text.trim().length < 10) { setError('Please add some content first.'); return }
    setError(''); setLoading(true); setResult(''); setParsed(null); setStreaming(''); setInputText(text)

    try {
      const userMsg = mode === 'flashcards' ? `Create flashcards from:\n\n${text}`
        : mode === 'quiz'                   ? `Create a quiz from:\n\n${text}`
        : `Transform this for me:\n\n${text}`

      const full = await askClaude(buildSystem(profile, mode), userMsg, p => setStreaming(p))
      setResult(full)

      let parsedData = null
      if (mode === 'flashcards' || mode === 'quiz') {
        try { parsedData = JSON.parse(full.replace(/```json|```/g, '').trim()) } catch {}
        setParsed(parsedData)
      }

      // Record session for memory + adaptive insight
      const snippet = text.slice(0, 60).replace(/\n/g, ' ')
      recordSession({
        topic: snippet,
        inputSnippet: snippet,
        mode, profile,
        score: null,   // quiz will update via onAddXP indirectly
      })

      if (mode === 'gamified') addXP(50)
      setStep('result')
    } catch (err) {
      setError(`Something went wrong: ${err.message}. Is the backend server running?`)
    } finally { setLoading(false); setStreaming('') }
  }, [mode, profile, recordSession, addXP])

  const handleRegenerate = useCallback(() => {
    setStep('input')
    setResult(''); setParsed(null)
  }, [])

  const handleNewSession = useCallback(() => {
    setStep('profile')
    setResult(''); setParsed(null); setInputText('')
  }, [])

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", maxWidth: 660, margin: '0 auto', padding: '36px 18px 60px' }}>
      <style>{FONTS}</style>

      {step === 'profile' && (
        <div className="fade-up">
          <ProfileStep
            profile={profile}   setProfile={setProfile}
            mode={mode}         setMode={setMode}
            xp={xp}             sessions={sessions || []}
            onContinue={() => setStep('input')}
          />
        </div>
      )}

      {step === 'input' && (
        <div className="fade-up">
          <InputStep
            profile={profile} mode={mode}
            profiles={PROFILES} modes={MODES}
            loading={loading} streaming={streaming} error={error}
            onGenerate={generate}
            onBack={() => setStep('profile')}
          />
        </div>
      )}

      {step === 'result' && (
        <div className="fade-up">
          <ResultStep
            mode={mode}           setMode={setMode}
            profile={profile}
            result={result}       parsed={parsed}
            inputText={inputText} xp={xp}
            onAddXP={addXP}
            onBack={handleRegenerate}
            onRegenerate={handleRegenerate}
            onNewSession={handleNewSession}
          />
        </div>
      )}
    </div>
  )
}
