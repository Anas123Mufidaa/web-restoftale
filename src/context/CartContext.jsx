import { createContext, useCallback, useContext, useMemo } from 'react'
import { usePersistentReducer } from '../hooks/usePersistentReducer'
import { STORAGE_KEYS } from '../config/siteConfig'
import { getProductById } from '../data/products'
import { cartCount, cartSubtotal, isValidCartItem, totalQtyForSize } from '../utils/cart'
import { useInventory } from './InventoryContext'
const CartContext = createContext(null)
function sanitize(raw) {
  if (!Array.isArray(raw)) return []
  return raw.filter((item) => isValidCartItem(item) && getProductById(item.id))
}
function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { id, name, price, size, color, available } = action.payload
      if (totalQtyForSize(state, id, size) >= available) return state
      const index = state.findIndex(
        (item) => item.id === id && item.size === size && item.color === color,
      )
      if (index >= 0) {
        return state.map((item, i) =>
          i === index
            ? {
                ...item,
                qty: item.qty + 1,
              }
            : item,
        )
      }
      return [
        ...state,
        {
          id,
          name,
          price,
          size,
          color,
          qty: 1,
        },
      ]
    }
    case 'INCREMENT': {
      const { index, available } = action.payload
      const item = state[index]
      if (!item) return state
      if (totalQtyForSize(state, item.id, item.size) >= available) return state
      return state.map((entry, i) =>
        i === index
          ? {
              ...entry,
              qty: entry.qty + 1,
            }
          : entry,
      )
    }
    case 'DECREMENT': {
      const { index } = action.payload
      const item = state[index]
      if (!item) return state
      const qty = item.qty - 1
      if (qty < 1) return state.filter((_, i) => i !== index)
      return state.map((entry, i) =>
        i === index
          ? {
              ...entry,
              qty,
            }
          : entry,
      )
    }
    case 'REMOVE':
      return state.filter((_, i) => i !== action.payload.index)
    case 'CLEAR':
      return []
    default:
      return state
  }
}
export function CartProvider({ children }) {
  const { getAvailable } = useInventory()
  const [items, dispatch] = usePersistentReducer(reducer, STORAGE_KEYS.cart, sanitize)
  const addItem = useCallback(
    (product, { size, color }) => {
      dispatch({
        type: 'ADD',
        payload: {
          id: product.id,
          name: product.name,
          price: product.price,
          size,
          color,
          available: getAvailable(product, size),
        },
      })
    },
    [dispatch, getAvailable],
  )
  const increment = useCallback(
    (index) => {
      const item = items[index]
      if (!item) return
      const available = getAvailable(getProductById(item.id), item.size)
      dispatch({
        type: 'INCREMENT',
        payload: {
          index,
          available,
        },
      })
    },
    [dispatch, getAvailable, items],
  )
  const decrement = useCallback(
    (index) =>
      dispatch({
        type: 'DECREMENT',
        payload: {
          index,
        },
      }),
    [dispatch],
  )
  const removeItem = useCallback(
    (index) =>
      dispatch({
        type: 'REMOVE',
        payload: {
          index,
        },
      }),
    [dispatch],
  )
  const clear = useCallback(
    () =>
      dispatch({
        type: 'CLEAR',
      }),
    [dispatch],
  )
  const count = useMemo(() => cartCount(items), [items])
  const subtotal = useMemo(() => cartSubtotal(items), [items])
  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      addItem,
      increment,
      decrement,
      removeItem,
      clear,
    }),
    [items, count, subtotal, addItem, increment, decrement, removeItem, clear],
  )
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}
