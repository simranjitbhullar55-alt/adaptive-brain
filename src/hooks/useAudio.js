// src/hooks/useAudio.js
import { useState, useRef, useEffect, useCallback } from 'react'

// Strip markdown/special chars so TTS sounds natural
export function cleanForSpeech(text) {
  return text
    .replace(/#{1,6}\s*/g, '')           // headings
    .replace(/\*\*(.*?)\*\*/g, '$1')     // bold
    .replace(/\*(.*?)\*/g, '$1')         // italic
    .replace(/`(.*?)`/g, '$1')           // inline code
    .replace(/^[-•*]\s*/gm, '')          // bullet dashes
    .replace(/^\d+\.\s*/gm, '')          // numbered list markers
    .replace(/\.\.\./g, ', ')            // ellipsis → natural pause comma
    .replace(/[_~]/g, '')                // underscores, tildes
    .replace(/\n{2,}/g, '. ')            // paragraph breaks → sentence pause
    .replace(/\n/g, ' ')                 // single newlines → space
    .replace(/\s{2,}/g, ' ')             // collapse spaces
    .trim()
}

export function useAudio() {
  const [playing, setPlaying]   = useState(false)
  const [paused,  setPaused]    = useState(false)
  const [progress,setProgress]  = useState(0)
  const [elapsed, setElapsed]   = useState(0)
  const [voices,  setVoices]    = useState([])
  const [speed,   setSpeed]     = useState(0.9)
  const [gender,  setGender]    = useState('female')
  const [selVoice,setSelVoice]  = useState(null)

  const timerRef   = useRef(null)
  const startRef   = useRef(0)
  const estRef     = useRef(0)
  const pausedAtRef = useRef(0)

  useEffect(() => {
    function loadVoices() { setVoices(window.speechSynthesis?.getVoices() || []) }
    loadVoices()
    window.speechSynthesis?.addEventListener('voiceschanged', loadVoices)
    return () => window.speechSynthesis?.removeEventListener('voiceschanged', loadVoices)
  }, [])

  const FEM_KEYS = ['samantha','victoria','ava','allison','karen','zira','moira','tessa','fiona','female','woman']
  const MAL_KEYS = ['daniel','alex','david','fred','mark','thomas','rishi','oliver','male','man']

  const pickVoice = useCallback((g) => {
    const en = voices.filter(v => v.lang.startsWith('en'))
    const keys = g === 'female' ? FEM_KEYS : MAL_KEYS
    return (
      en.find(v => keys.some(k => v.name.toLowerCase().includes(k))) ||
      en.find(v => /natural|enhanced|premium/.test(v.name.toLowerCase())) ||
      en[0] || voices[0]
    )
  }, [voices])

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel()
    setPlaying(false); setPaused(false)
    setProgress(0); setElapsed(0)
    clearInterval(timerRef.current)
  }, [])

  const speak = useCallback((rawText) => {
    if (!window.speechSynthesis) { alert('Your browser does not support text-to-speech.'); return }
    window.speechSynthesis.cancel()
    clearInterval(timerRef.current)

    const text = cleanForSpeech(rawText)
    const utt  = new SpeechSynthesisUtterance(text)
    utt.rate   = speed
    utt.pitch  = gender === 'female' ? 1.08 : 0.85
    utt.volume = 1
    const v = selVoice || pickVoice(gender)
    if (v) utt.voice = v

    const est = (text.length / 14) * (1 / speed) * 1000
    estRef.current   = est
    startRef.current = Date.now()

    utt.onstart = () => {
      setPlaying(true); setPaused(false); setProgress(0); setElapsed(0)
      timerRef.current = setInterval(() => {
        const el = Date.now() - startRef.current
        setElapsed(el)
        setProgress(Math.min(98, (el / est) * 100))
      }, 300)
    }
    utt.onend   = () => { setPlaying(false); setPaused(false); setProgress(100); clearInterval(timerRef.current) }
    utt.onerror = () => { setPlaying(false); setPaused(false); clearInterval(timerRef.current) }
    window.speechSynthesis.speak(utt)
  }, [speed, gender, selVoice, pickVoice])

  const togglePause = useCallback(() => {
    if (!playing) return
    if (paused) {
      window.speechSynthesis.resume()
      startRef.current = Date.now() - pausedAtRef.current
      timerRef.current = setInterval(() => {
        const el = Date.now() - startRef.current
        setElapsed(el); setProgress(Math.min(98, (el / estRef.current) * 100))
      }, 300)
      setPaused(false)
    } else {
      window.speechSynthesis.pause()
      pausedAtRef.current = elapsed
      clearInterval(timerRef.current)
      setPaused(true)
    }
  }, [playing, paused, elapsed])

  const displayVoices = voices
    .filter(v => v.lang.startsWith('en'))
    .filter(v => {
      const keys = gender === 'female' ? FEM_KEYS : MAL_KEYS
      return keys.some(k => v.name.toLowerCase().includes(k))
    })
    .slice(0, 5)

  return {
    playing, paused, progress, elapsed, voices, displayVoices,
    speed, setSpeed, gender, setGender, selVoice, setSelVoice,
    estRef, speak, stop, togglePause,
  }
}
