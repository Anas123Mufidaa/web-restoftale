import { OptionButton } from '../../../components/ui/OptionButton'
export function ColorSelector({ colors, selected, onSelect }) {
  return (
    <div>
      <p className="eyebrow">Colour</p>
      <div className="mt-2 mb-5 flex flex-wrap gap-2">
        {colors.map((color) => (
          <OptionButton key={color} pressed={color === selected} onClick={() => onSelect(color)}>
            {color}
          </OptionButton>
        ))}
      </div>
    </div>
  )
}
