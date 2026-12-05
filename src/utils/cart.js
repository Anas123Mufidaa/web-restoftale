export function isSameLine(item, selection) {
  return item.id === selection.id && item.size === selection.size && item.color === selection.color
}
export function totalQtyForSize(cart, id, size) {
  return cart
    .filter((item) => item.id === id && item.size === size)
    .reduce((sum, item) => sum + item.qty, 0)
}
export function cartCount(cart) {
  return cart.reduce((sum, item) => sum + item.qty, 0)
}
export function cartSubtotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0)
}
export function isValidCartItem(item) {
  return (
    item &&
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    item.size != null &&
    typeof item.color === 'string' &&
    Number.isInteger(item.qty) &&
    item.qty > 0
  )
}
