import { Suspense } from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-xl font-bold text-gray-900">
              ShoppyGlobe
            </Link>
            <nav className="flex items-center space-x-4">
              <Link to="/cart" className="text-gray-700 hover:text-gray-900">
                Cart
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main>
        <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}