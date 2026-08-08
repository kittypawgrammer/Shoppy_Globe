import { createBrowserRouter } from 'react-router-dom'
import { lazy, Suspense } from 'react'

// eslint-disable-next-line react-refresh/only-export-components
const Home = lazy(() => import('../pages/Home'))
// eslint-disable-next-line react-refresh/only-export-components
const ProductDetail = lazy(() => import('../pages/ProductDetail'))
// eslint-disable-next-line react-refresh/only-export-components
const Cart = lazy(() => import('../pages/Cart'))
// eslint-disable-next-line react-refresh/only-export-components
const Checkout = lazy(() => import('../pages/Checkout'))
// eslint-disable-next-line react-refresh/only-export-components
const NotFound = lazy(() => import('../components/NotFound'))

// eslint-disable-next-line react-refresh/only-export-components
const LoadingFallback = () => <div className="p-8 text-center">Loading...</div>

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <Home />
      </Suspense>
    ),
  },
  {
    path: '/product/:id',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ProductDetail />
      </Suspense>
    ),
  },
  {
    path: '/cart',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <Cart />
      </Suspense>
    ),
  },
  {
    path: '/checkout',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <Checkout />
      </Suspense>
    ),
  },
  {
    path: '*',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <NotFound />
      </Suspense>
    ),
  },
])