import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BrandLogo } from '../common/BrandLogo'
import { NAV_LINKS } from '../../config/siteConfig'
import { useCart } from '../../context/CartContext'
import { cn } from '../../utils/cn'
const linkClass = ({ isActive }) => cn('text-link underline-offset-4', isActive && 'underline')

function CartIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3h2l2.2 10.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L21 7H6" />
      <circle cx="9.5" cy="19" r="1" />
      <circle cx="18" cy="19" r="1" />
    </svg>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  const closeMenu = () => setOpen(false)
  return (
    <header className="site-header border-border bg-background sticky top-0 z-[5] flex items-center justify-between border-b">
      <Link to="/" aria-label="Rest of Tale, home" className="no-underline">
        <BrandLogo className="h-[28px] sm:h-[34px]" />
      </Link>

      <button
        type="button"
        className="text-link min-h-[44px] border-0 bg-transparent px-0 py-2 sm:hidden"
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen((previous) => !previous)}
      >
        Menu
      </button>

      <nav
        id="primary-nav"
        aria-label="Main"
        onClick={closeMenu}
        className={cn(
          'flex-col gap-6',
          open ? 'flex' : 'hidden',
          'page-gutter border-border bg-background absolute top-full right-0 left-0 border-b py-8',
          'sm:static sm:flex sm:flex-row sm:items-center sm:border-0 sm:bg-transparent sm:p-0',
        )}
      >
        {NAV_LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} className={linkClass}>
            {link.label}
          </NavLink>
        ))}
        <NavLink
          to="/cart"
          aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
          className={(state) => cn(linkClass(state), 'inline-flex items-center gap-2')}
        >
          <CartIcon />
          <span aria-hidden="true">{count}</span>
        </NavLink>
      </nav>
    </header>
  )
}
