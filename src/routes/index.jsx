import { createBrowserRouter } from 'react-router-dom'
import { lazy } from 'react'

// Route definitions using createBrowserRouter with React.lazy code splitting.
// Each page is a separate chunk loaded on demand to keep the initial bundle small.
// eslint-disable-next-line react-refresh/only-export-components
const RootLayout = lazy(() => import('./RootLayout'))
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

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'product/:id', element: <ProductDetail /> },
      { path: 'cart', element: <Cart /> },
      { path: 'checkout', element: <Checkout /> },
    ],
  },
  { path: '*', element: <NotFound /> },
])