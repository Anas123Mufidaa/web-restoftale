export function formatIDR(amount) {
  const value = Math.round(Number(amount) || 0)
  return `Rp ${value.toLocaleString('id-ID')}`
}
