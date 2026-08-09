import { Outlet } from 'react-router-dom'
import { Suspense } from 'react'
import Header from '../components/Header'
import Loading from '../components/Loading'

// Root layout rendered for every authenticated-free page: a shared Header
// and a Suspense boundary that shows a spinner while lazy routes load.
export default function RootLayout() {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  )
}