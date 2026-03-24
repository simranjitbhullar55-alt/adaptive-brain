// src/lib/storage.js
import { STORAGE_KEY } from './constants.js'

const DEFAULT = { sessions: [], xp: 0, profile: 'standard', mode: 'summary' }

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT
  } catch {
    return DEFAULT
  }
}

export function saveStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch { /* quota exceeded - silently skip */ }
}

export function addSession(store, session) {
  // Keep only last 20 sessions to avoid bloating localStorage
  const sessions = [session, ...store.sessions].slice(0, 20)
  return { ...store, sessions }
}

export function clearStore() {
  localStorage.removeItem(STORAGE_KEY)
}
