import { Row } from '../../../components/common/Row'
import { formatIDR } from '../../../utils/currency'
export function OrderSummary({ items, total }) {
  return (
    <div>
      {items.map((item) => (
        <Row key={`${item.id}-${item.size}-${item.color}`}>
          <span>
            {item.name} × {item.qty} <span className="text-muted">({item.size})</span>
          </span>
          <span>{formatIDR(item.price * item.qty)}</span>
        </Row>
      ))}
      <p className="text-[1.3rem]">Total {formatIDR(total)}</p>
    </div>
  )
}
