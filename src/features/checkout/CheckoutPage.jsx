import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Section } from '../../components/common/Section'
import { Button } from '../../components/ui/Button'
import { CheckoutForm } from './components/CheckoutForm'
import { OrderSummary } from './components/OrderSummary'
import { useCart } from '../../context/CartContext'
import { useInventory } from '../../context/InventoryContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { CHECKOUT_FIELDS, validateCheckout } from '../../utils/validation'
import { generateOrderReference, revalidateCart } from '../../services/checkoutService'
import { writeSessionValue } from '../../services/storageService'
import { STORAGE_KEYS } from '../../config/siteConfig'
const emptyValues = () => Object.fromEntries(CHECKOUT_FIELDS.map((field) => [field.name, '']))
export default function CheckoutPage() {
  useDocumentTitle('Checkout')
  const navigate = useNavigate()
  const { items, subtotal, clear } = useCart()
  const { overrides, applyOrder } = useInventory()
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  if (items.length === 0) {
    return (
      <Section>
        <h1>Bag</h1>
        <p>Your bag is empty.</p>
        <Button to="/collection">Browse the collection</Button>
      </Section>
    )
  }
  const handleChange = (name, value) => {
    setValues((current) => ({
      ...current,
      [name]: value,
    }))
  }
  const handleSubmit = (event) => {
    event.preventDefault()
    const { valid, errors: fieldErrors } = validateCheckout(values)
    setErrors(fieldErrors)
    if (!valid) return
    const { ok, problems } = revalidateCart(items, overrides)
    if (!ok) {
      setFormError(`${problems[0].message} Please review your bag.`)
      return
    }
    const reference = generateOrderReference()
    applyOrder(items)
    writeSessionValue(STORAGE_KEYS.lastOrder, reference)
    clear()
    navigate('/confirmed')
  }
  return (
    <Section className="editorial-grid">
      <CheckoutForm
        values={values}
        errors={errors}
        onChange={handleChange}
        onSubmit={handleSubmit}
        formError={formError}
      />
      <OrderSummary items={items} total={subtotal} />
    </Section>
  )
}
