import { OptionButton } from '../../../components/ui/OptionButton'
export function SizeSelector({ product, selected, onSelect, getAvailable }) {
  return (
    <div>
      <p className="eyebrow">Size</p>
      <div className="mt-2 mb-5 flex flex-wrap gap-2">
        {Object.keys(product.stock).map((size) => (
          <OptionButton
            key={size}
            pressed={size === selected}
            disabled={getAvailable(product, size) <= 0}
            onClick={() => onSelect(size)}
          >
            {size}
          </OptionButton>
        ))}
      </div>
    </div>
  )
}
