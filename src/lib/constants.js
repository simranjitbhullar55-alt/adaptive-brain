// src/lib/constants.js

export const C = {
  indigo:  '#6366f1', iL: 'rgba(99,102,241,0.11)',  iB: 'rgba(99,102,241,0.22)',
  violet:  '#8b5cf6', vL: 'rgba(139,92,246,0.11)',  vB: 'rgba(139,92,246,0.22)',
  emerald: '#10b981', eL: 'rgba(16,185,129,0.10)',  eB: 'rgba(16,185,129,0.22)',
  amber:   '#f59e0b', aL: 'rgba(245,158,11,0.10)',
  rose:    '#f43f5e', rL: 'rgba(244,63,94,0.10)',
  sky:     '#0ea5e9', sL: 'rgba(14,165,233,0.10)',
}

export const PROFILES = [
  { id: 'standard', label: 'Standard Learner',  icon: '◎', color: C.indigo,  bg: C.iL, desc: 'Balanced academic language with clear structure' },
  { id: 'adhd',     label: 'Focus Seeker',       icon: '⚡', color: C.amber,  bg: C.aL, desc: 'Bite-sized chunks, gamified milestones, frequent rewards' },
  { id: 'dyslexia', label: 'Dyslexia-Friendly',  icon: '◈', color: C.emerald,bg: C.eL, desc: 'Short sentences, visual spacing, bold key terms' },
  { id: 'esl',      label: 'Global Scholar',     icon: '🌐', color: C.sky,    bg: C.sL, desc: 'Simple vocabulary, technical terms explained immediately' },
  { id: 'audio',    label: 'Audio Learner',      icon: '♪', color: C.violet, bg: C.vL, desc: 'Conversational prose ideal for listening on the go' },
  { id: 'visual',   label: 'Visual Thinker',     icon: '◉', color: C.rose,   bg: C.rL, desc: 'Analogies, comparisons, structured tables and lists' },
]

export const MODES = [
  { id: 'summary',    label: 'Smart Summary',   icon: '◎', color: C.indigo  },
  { id: 'flashcards', label: 'Flashcards',       icon: '⬡', color: C.violet  },
  { id: 'quiz',       label: 'Quiz Me',          icon: '?', color: C.emerald },
  { id: 'gamified',   label: '5-Min Challenges', icon: '⚡', color: C.amber   },
  { id: 'audio',      label: 'Listen Mode',      icon: '♪', color: C.violet  },
  { id: 'simplify',   label: 'Plain Language',   icon: '◈', color: C.sky     },
]

export const SPEED_OPTIONS = [
  { value: 0.75, label: '0.75×' },
  { value: 0.9,  label: '0.9×'  },
  { value: 1.0,  label: '1×'    },
  { value: 1.15, label: '1.15×' },
  { value: 1.3,  label: '1.3×'  },
]

// localStorage key
export const STORAGE_KEY = 'adaptive_brain_v1'
