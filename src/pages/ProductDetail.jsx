import { useParams, Link } from 'react-router-dom'
import { useProductDetail } from '../hooks/useProductDetail'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, selectCartQuantityById } from '../store/slices/cartSlice'
import { useCallback } from 'react'
import { ProductDetailSkeleton } from '../components/Loading'

// ProductDetail page: fetches a single product by the /product/:id route
// param and shows its full details with an Add to Cart action.
export default function ProductDetail() {
  const { id } = useParams()
  const { product, loading, error } = useProductDetail(id)
  const dispatch = useDispatch()

  // Quantity of this product already in the cart (0 if not added yet), used
  // to show "In Cart" feedback on the button instead of silently incrementing.
  // The route param is a string, so it is cast to a number to match cart ids.
  const cartQuantity = useSelector((state) =>
    selectCartQuantityById(state, Number(id))
  )

  // Only dispatch when the product has loaded successfully.
  const handleAddToCart = useCallback(() => {
    if (product) {
      dispatch(addToCart(product))
    }
  }, [dispatch, product])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container py-8">
          <ProductDetailSkeleton />
        </div>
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
      <div className="container py-8">
        <Link
          to="/"
          className="inline-block text-purple-600 hover:underline mb-6"
        >
          ← Back to Products
        </Link>

        <div className="card">
          <div className="md:flex">
            <div className="md:w-1/2 relative">
              <img
                src={product.thumbnail || product.images?.[0] || ''}
                alt={product.title}
                className="w-full h-96 md:h-full object-cover"
                loading="lazy"
                width="600"
                height="600"
              />
            </div>
            <div className="md:w-1/2 p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.title}
              </h1>
              <p className="text-gray-600 mb-6">{product.description}</p>

              <div className="flex items-center gap-4 mb-6 flex-wrap">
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
                className={product.stock > 0 ? 'btn-primary w-full text-lg' : 'btn-disabled w-full text-lg'}
              >
                {product.stock > 0
                  ? cartQuantity > 0
                    ? `In Cart (${cartQuantity})`
                    : 'Add to Cart'
                  : 'Out of Stock'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}