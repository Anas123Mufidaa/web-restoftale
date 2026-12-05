import { InventoryProvider } from '../context/InventoryContext'
import { CartProvider } from '../context/CartContext'
export function AppProviders({ children }) {
  return (
    <InventoryProvider>
      <CartProvider>{children}</CartProvider>
    </InventoryProvider>
  )
}
