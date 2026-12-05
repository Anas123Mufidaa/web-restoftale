import { getProductById } from '../data/products'
import { getAvailableStock } from '../utils/inventory'
export function generateOrderReference() {
  return `RT-${Date.now().toString(36).toUpperCase()}`
}
export function revalidateCart(cart, overrides = {}) {
  const totals = new Map()
  for (const item of cart) {
    const key = `${item.id}__${item.size}`
    const entry = totals.get(key) ?? {
      id: item.id,
      size: item.size,
      qty: 0,
    }
    entry.qty += item.qty
    totals.set(key, entry)
  }
  const problems = []
  for (const { id, size, qty } of totals.values()) {
    const product = getProductById(id)
    const available = getAvailableStock(product, size, overrides)
    if (!product) {
      problems.push({
        id,
        size,
        message: 'This item is no longer available.',
      })
    } else if (qty > available) {
      problems.push({
        id,
        size,
        message: `Only ${available} of ${product.name} (${size}) left.`,
      })
    }
  }
  return {
    ok: problems.length === 0,
    problems,
  }
}
