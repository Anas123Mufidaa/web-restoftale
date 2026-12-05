export const LOW_STOCK_THRESHOLD = 3
export function stockKey(productId, size) {
  return `${productId}${size}`
}
export function getAvailableStock(product, size, overrides = {}) {
  if (!product || size == null) return 0
  const key = stockKey(product.id, size)
  if (Object.prototype.hasOwnProperty.call(overrides, key)) {
    return Math.max(0, overrides[key])
  }
  return product.stock?.[size] ?? 0
}
export function isSoldOut(product, overrides = {}) {
  const sizes = Object.keys(product?.stock ?? {})
  if (sizes.length === 0) return true
  return sizes.every((size) => getAvailableStock(product, size, overrides) <= 0)
}
export function stockState(available) {
  if (available <= 0) return 'sold-out'
  if (available <= LOW_STOCK_THRESHOLD) return 'low'
  return 'in-stock'
}
export function availabilityMessage(size, available) {
  if (size == null) return 'Select a size'
  const state = stockState(available)
  if (state === 'sold-out') return 'Sold out'
  if (state === 'low') return `Only ${available} left`
  return 'In stock'
}
