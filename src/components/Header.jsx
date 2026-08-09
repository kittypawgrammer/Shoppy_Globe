import { Link, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useState, useCallback } from 'react'
import { setSearchQuery, selectSearchQuery } from '../store/slices/searchSlice'
import { selectCartCount } from '../store/slices/cartSlice'

// App header with the ShoppyGlobe brand, search bar, cart icon with a
// live item-count badge, and a responsive mobile menu.
export default function Header() {
  const dispatch = useDispatch()
  const location = useLocation()
  const cartCount = useSelector(selectCartCount)
  const searchQuery = useSelector(selectSearchQuery)

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [mobileSearchQuery, setMobileSearchQuery] = useState(searchQuery)

  const handleSearchChange = useCallback((e) => {
    const value = e.target.value
    setMobileSearchQuery(value)
    dispatch(setSearchQuery(value))
  }, [dispatch])

  const handleSearchSubmit = useCallback((e) => {
    e.preventDefault()
  }, [])

  const handleMobileSearchSubmit = useCallback((e) => {
    e.preventDefault()
    dispatch(setSearchQuery(mobileSearchQuery))
    setMobileSearchOpen(false)
  }, [dispatch, mobileSearchQuery])

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false)
    setMobileSearchOpen(false)
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold text-gray-900 flex-shrink-0">
            ShoppyGlobe
          </Link>

          <nav className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-8">
            <form onSubmit={handleSearchSubmit} className="w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search products..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </form>
          </nav>

          <div className="hidden md:flex items-center space-x-4 flex-shrink-0">
            <Link
              to="/cart"
              className={`relative text-gray-700 hover:text-gray-900 transition-colors ${
                isActive('/cart') ? 'text-purple-600' : ''
              }`}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a2 2 0 00-2-2H5a2 2 0 00-2 2v18a2 2 0 002 2h14a2 2 0 002-2v-4"
                />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
              aria-label="Search"
              aria-expanded={mobileSearchOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-gray-900 transition-colors"
              aria-label={`Cart ${cartCount > 0 ? `with ${cartCount} items` : 'empty'}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a2 2 0 00-2-2H5a2 2 0 00-2 2v18a2 2 0 002 2h14a2 2 0 002-2v-4" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileSearchOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-slide-down">
            <form onSubmit={handleMobileSearchSubmit} className="w-full">
              <input
                type="text"
                value={mobileSearchQuery}
                onChange={(e) => setMobileSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                autoFocus
              />
            </form>
          </div>
        )}

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-slide-down">
            <nav className="flex flex-col space-y-2">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors ${isActive('/') ? 'bg-purple-50 text-purple-600' : ''}`}
                onClick={closeMenu}
              >
                Home
              </Link>
              <Link
                to="/cart"
                className={`px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors ${isActive('/cart') ? 'bg-purple-50 text-purple-600' : ''}`}
                onClick={closeMenu}
              >
                Cart {cartCount > 0 && <span className="ml-2 bg-purple-100 text-purple-600 text-xs px-2 py-0.5 rounded-full">{cartCount}</span>}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}