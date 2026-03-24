// src/hooks/useStore.js
import { useState, useCallback } from 'react'
import { loadStore, saveStore, addSession } from '../lib/storage.js'

export function useStore() {
  const [store, setStore] = useState(() => loadStore())

  const update = useCallback((changes) => {
    setStore(prev => {
      const next = { ...prev, ...changes }
      saveStore(next)
      return next
    })
  }, [])

  const recordSession = useCallback((session) => {
    setStore(prev => {
      const next = addSession(prev, { ...session, ts: Date.now() })
      saveStore(next)
      return next
    })
  }, [])

  const addXP = useCallback((pts) => {
    setStore(prev => {
      const next = { ...prev, xp: (prev.xp || 0) + pts }
      saveStore(next)
      return next
    })
  }, [])

  return { store, update, recordSession, addXP }
}
