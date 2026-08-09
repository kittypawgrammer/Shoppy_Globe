import { Outlet } from 'react-router-dom'
import { Suspense } from 'react'
import Header from '../components/Header'
import Loading from '../components/Loading'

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