import { useEffect, useReducer } from 'react'
import { readJSON, writeJSON } from '../services/storageService'
export function usePersistentReducer(reducer, key, init) {
  const [state, dispatch] = useReducer(reducer, undefined, () => init(readJSON(key, undefined)))
  useEffect(() => {
    writeJSON(key, state)
  }, [key, state])
  return [state, dispatch]
}
