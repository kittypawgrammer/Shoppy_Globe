import { useSelector } from 'react-redux'
import { useProducts } from '../hooks/useProducts'
import ProductItem from '../components/ProductItem'
import { ProductSkeleton } from '../components/Loading'
import { Link } from 'react-router-dom'
import { selectSearchQuery } from '../store/slices/searchSlice'

export default function ProductList() {
  const { products, loading, error } = useProducts()
  const searchQuery = useSelector(selectSearchQuery)

  // Filter the fetched products by the Redux search query in real time,
  // matching against the product title (case-insensitive).
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="h-8 bg-gray-200 rounded w-48 mb-6 animate-pulse"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-600">
        Error: {error}
      </div>
    )
  }

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          {searchQuery ? `Results for "${searchQuery}"` : 'All Products'}
        </h2>
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-600 py-12">
            No products found
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`}>
                <ProductItem product={product} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}