import logo from '../../assets/brand/rest-of-tale-logo.png'
import { cn } from '../../utils/cn'
export function BrandLogo({ className }) {
  return (
    <img
      src={logo}
      alt="Rest of Tale"
      width={760}
      height={168}
      className={cn('block w-auto', className)}
    />
  )
}
