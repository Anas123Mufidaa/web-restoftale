import { OptionButton } from '../../../components/ui/OptionButton'
export function CollectionFilter({ categories, selected, onSelect }) {
  return (
    <div className="my-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      {categories.map((category) => (
        <OptionButton
          key={category}
          pressed={category === selected}
          onClick={() => onSelect(category)}
        >
          {category}
        </OptionButton>
      ))}
    </div>
  )
}
