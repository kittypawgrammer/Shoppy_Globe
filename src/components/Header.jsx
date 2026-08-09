import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { clearSearch } from '../store/slices/searchSlice'

export default function Header() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)
  const searchQuery = useSelector((state) => state.search.query)

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const handleSearchChange = (e) => {
    dispatch(clearSearch())
    dispatch({ type: 'search/setSearchQuery', payload: e.target.value })
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold text-gray-900">
            ShoppyGlobe
          </Link>

          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md mx-8">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search products..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </form>

          <nav className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative text-gray-700 hover:text-gray-900"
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
          </nav>
        </div>
      </div>
    </header>
  )
}