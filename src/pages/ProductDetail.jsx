import { useParams, Link } from 'react-router-dom'
import { useProductDetail } from '../hooks/useProductDetail'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice'

export default function ProductDetail() {
  const { id } = useParams()
  const { product, loading, error } = useProductDetail(id)
  const dispatch = useDispatch()

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product))
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="p-8 text-center">Loading product...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="p-8 text-center text-red-600">
          Error: {error}
          <Link to="/" className="ml-4 text-purple-600 hover:underline">
            Go Home
          </Link>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="p-8 text-center text-red-600">
          Product not found
          <Link to="/" className="ml-4 text-purple-600 hover:underline">
            Go Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/"
          className="inline-block text-purple-600 hover:underline mb-6"
        >
          ← Back to Products
        </Link>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                src={product.thumbnail || product.images?.[0] || ''}
                alt={product.title}
                className="w-full h-96 md:h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.title}
              </h1>
              <p className="text-gray-600 mb-6">{product.description}</p>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-purple-600">
                  ${product.price}
                </span>
                {product.discountPercentage > 0 && (
                  <span className="text-lg text-gray-900 line-through text-gray-400">
                    ${(product.price * (1 + product.discountPercentage / 100)).toFixed(2)}
                  </span>
                )}
                {product.rating && (
                  <span className="text-yellow-600">
                    ★ {product.rating}/5
                  </span>
                )}
              </div>

              <div className="space-y-4 mb-6">
                <p className="text-gray-600">
                  <span className="font-semibold">Category:</span>{' '}
                  {product.category}
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold">Brand:</span> {product.brand}
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold">Stock:</span>{' '}
                  {product.stock > 0 ? (
                    <span className="text-green-600">{product.stock} available</span>
                  ) : (
                    <span className="text-red-600">Out of stock</span>
                  )}
                </p>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="w-full px-6 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-lg font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}