import { createContext, useCallback, useContext, useMemo } from 'react'
import { usePersistentReducer } from '../hooks/usePersistentReducer'
import { STORAGE_KEYS } from '../config/siteConfig'
import { getProductById } from '../data/products'
import { getAvailableStock, isSoldOut, stockKey } from '../utils/inventory'
const InventoryContext = createContext(null)
function sanitize(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const clean = {}
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === 'number' && Number.isFinite(value)) {
      clean[key] = Math.max(0, Math.trunc(value))
    }
  }
  return clean
}
function reducer(state, action) {
  switch (action.type) {
    case 'APPLY_ORDER': {
      const totals = new Map()
      for (const item of action.cart) {
        const composite = `${item.id}__${item.size}`
        const entry = totals.get(composite) ?? {
          id: item.id,
          size: item.size,
          qty: 0,
        }
        entry.qty += item.qty
        totals.set(composite, entry)
      }
      const next = {
        ...state,
      }
      for (const { id, size, qty } of totals.values()) {
        const product = getProductById(id)
        if (!product) continue
        const current = getAvailableStock(product, size, state)
        next[stockKey(id, size)] = Math.max(0, current - qty)
      }
      return next
    }
    case 'RESET':
      return {}
    default:
      return state
  }
}
export function InventoryProvider({ children }) {
  const [overrides, dispatch] = usePersistentReducer(reducer, STORAGE_KEYS.stock, sanitize)
  const getAvailable = useCallback(
    (product, size) => getAvailableStock(product, size, overrides),
    [overrides],
  )
  const productSoldOut = useCallback((product) => isSoldOut(product, overrides), [overrides])
  const applyOrder = useCallback(
    (cart) =>
      dispatch({
        type: 'APPLY_ORDER',
        cart,
      }),
    [dispatch],
  )
  const reset = useCallback(
    () =>
      dispatch({
        type: 'RESET',
      }),
    [dispatch],
  )
  const value = useMemo(
    () => ({
      overrides,
      getAvailable,
      productSoldOut,
      applyOrder,
      reset,
    }),
    [overrides, getAvailable, productSoldOut, applyOrder, reset],
  )
  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>
}
export function useInventory() {
  const context = useContext(InventoryContext)
  if (!context) throw new Error('useInventory must be used within an InventoryProvider')
  return context
}
