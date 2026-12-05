import { TextField } from '../../../components/ui/TextField'
import { SelectField } from '../../../components/ui/SelectField'
import { Button } from '../../../components/ui/Button'
import { CHECKOUT_FIELDS } from '../../../utils/validation'
export function CheckoutForm({ values, errors, onChange, onSubmit, formError }) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <h2>Checkout</h2>
      <div className="border-muted my-4 border border-dashed p-3 text-[0.85rem]">
        <b>TEST CHECKOUT.</b> No payment is taken and no real order is placed.
      </div>

      {CHECKOUT_FIELDS.map((field) => (
        <TextField
          key={field.name}
          name={field.name}
          label={field.label}
          type={field.type}
          autoComplete={field.autoComplete}
          value={values[field.name]}
          error={errors[field.name]}
          onChange={(event) => onChange(field.name, event.target.value)}
        />
      ))}

      <SelectField label="Courier" defaultValue="placeholder">
        <option value="placeholder">[Placeholder] Courier, rate TBD</option>
      </SelectField>

      <p className="text-muted my-4 text-[0.85rem]">
        Live payment would be handled server-side (for example Midtrans or Xendit): the server
        creates the transaction and confirms it via webhook. API keys stay on the server, never in
        this page.
      </p>

      {formError && (
        <p role="alert" className="text-danger text-[0.85rem]">
          {formError}
        </p>
      )}

      <Button type="submit">Place test order</Button>
    </form>
  )
}
