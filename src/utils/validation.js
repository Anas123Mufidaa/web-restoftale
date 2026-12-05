export const CHECKOUT_FIELDS = [
  {
    name: 'name',
    label: 'Full name',
    type: 'text',
    autoComplete: 'name',
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'phone',
    label: 'Phone',
    type: 'tel',
    autoComplete: 'tel',
  },
  {
    name: 'address',
    label: 'Address',
    type: 'text',
    autoComplete: 'street-address',
  },
  {
    name: 'city',
    label: 'City and postcode',
    type: 'text',
    autoComplete: 'address-level2',
  },
]
const CHECKOUT_RULES = {
  name: (v) => v.trim().length > 1,
  email: (v) => /^\S+@\S+\.\S+$/.test(v.trim()),
  phone: (v) => /^[+\d][\d\s-]{7,}$/.test(v.trim()),
  address: (v) => v.trim().length > 5,
  city: (v) => v.trim().length > 2,
}
export function validateCheckout(values) {
  const errors = {}
  for (const field of CHECKOUT_FIELDS) {
    const rule = CHECKOUT_RULES[field.name]
    if (!rule(values[field.name] ?? '')) {
      errors[field.name] = 'Check this field.'
    }
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}
