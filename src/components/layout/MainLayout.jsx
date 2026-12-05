import { Suspense, useEffect } from 'react'
import { Outlet, ScrollRestoration, useNavigate } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
const LEGACY_ROUTES = new Set([
  'collection',
  'journal',
  'archive',
  'about',
  'cart',
  'checkout',
  'confirmed',
])
function useLegacyHashRedirect() {
  const navigate = useNavigate()
  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, '')
    if (!raw || raw.startsWith('/')) return
    if (raw === 'home') {
      navigate('/', {
        replace: true,
      })
    } else if (raw.startsWith('product-')) {
      navigate('/collection', {
        replace: true,
      })
    } else if (LEGACY_ROUTES.has(raw)) {
      navigate(`/${raw}`, {
        replace: true,
      })
    }
  }, [navigate])
}
export function MainLayout() {
  useLegacyHashRedirect()
  return (
    <>
      <a
        href="#main"
        className="focus:border-border focus:bg-background sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-[5vw] focus:z-10 focus:border focus:p-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="min-h-[70vh]">
        <Suspense fallback={<div className="section-shell text-muted">Loading…</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}
