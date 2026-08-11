import { useDispatch, useSelector } from 'react-redux'
import { addToCart, selectCartQuantityById } from '../store/slices/cartSlice'
import { memo, useCallback } from 'react'
import PropTypes from 'prop-types'

// Memoized product card shown in the ProductList grid.
// Wrapped in memo so cards only re-render when their product prop changes.
const ProductItem = memo(function ProductItem({ product }) {
  const dispatch = useDispatch()

  // Quantity of this product already in the cart (0 if not added yet), used
  // to show "In Cart" feedback on the button instead of silently incrementing.
  const cartQuantity = useSelector((state) =>
    selectCartQuantityById(state, product.id)
  )

  const isOutOfStock = product.stock <= 0

  // stopPropagation prevents the wrapping <Link> from navigating when the
  // "Add to Cart" button is clicked instead.
  const handleAddToCart = useCallback((e) => {
    e.stopPropagation()
    dispatch(addToCart(product))
  }, [dispatch, product])

  return (
    <div className="card card-hover">
      <img
        src={product.thumbnail || product.images?.[0] || ''}
        alt={product.title}
        className="w-full h-48 object-cover"
        loading="lazy"
        width="300"
        height="300"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-purple-600">
            ${product.price}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={
              isOutOfStock
                ? 'btn-disabled text-sm px-4 py-2'
                : 'btn-primary text-sm px-4 py-2'
            }
          >
            {isOutOfStock
              ? 'Out of Stock'
              : cartQuantity > 0
                ? `In Cart (${cartQuantity})`
                : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
})

ProductItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    price: PropTypes.number.isRequired,
    stock: PropTypes.number.isRequired,
    thumbnail: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
}

export default ProductItem