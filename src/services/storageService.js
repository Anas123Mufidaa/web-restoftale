export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}
export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
export function readSessionValue(key, fallback = '') {
  try {
    const raw = sessionStorage.getItem(key)
    return raw === null ? fallback : raw
  } catch {
    return fallback
  }
}
export function writeSessionValue(key, value) {
  try {
    sessionStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}
