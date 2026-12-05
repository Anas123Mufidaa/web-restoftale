import { lazy } from 'react'
import { createBrowserRouter, createHashRouter } from 'react-router-dom'
import { MainLayout } from '../components/layout/MainLayout'
import HomePage from '../features/home/HomePage'
const CollectionPage = lazy(() => import('../features/collection/CollectionPage'))
const ProductDetailPage = lazy(() => import('../features/product/ProductDetailPage'))
const JournalPage = lazy(() => import('../features/journal/JournalPage'))
const ArchivePage = lazy(() => import('../features/archive/ArchivePage'))
const AboutPage = lazy(() => import('../features/about/AboutPage'))
const CartPage = lazy(() => import('../features/cart/CartPage'))
const CheckoutPage = lazy(() => import('../features/checkout/CheckoutPage'))
const OrderConfirmationPage = lazy(() => import('../features/checkout/OrderConfirmationPage'))
const NotFoundPage = lazy(() => import('../features/not-found/NotFoundPage'))
const routes = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'collection',
        element: <CollectionPage />,
      },
      {
        path: 'product/:productId',
        element: <ProductDetailPage />,
      },
      {
        path: 'journal',
        element: <JournalPage />,
      },
      {
        path: 'archive',
        element: <ArchivePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'cart',
        element: <CartPage />,
      },
      {
        path: 'checkout',
        element: <CheckoutPage />,
      },
      {
        path: 'confirmed',
        element: <OrderConfirmationPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]
const createRouter =
  import.meta.env.VITE_ROUTER_MODE === 'hash' ? createHashRouter : createBrowserRouter
export const router = createRouter(routes)
