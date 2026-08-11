import { useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity } from '../store/slices/cartSlice'
import { memo, useCallback } from 'react'
import PropTypes from 'prop-types'

// Memoized cart line item with quantity controls and remove button.
// Quantity is never allowed to go below 1 (buttons are disabled at 1).
const CartItem = memo(function CartItem({ item }) {
  const dispatch = useDispatch()

  const handleQuantityChange = useCallback((newQuantity) => {
    if (newQuantity < 1) return
    dispatch(updateQuantity({ id: item.id, quantity: newQuantity }))
  }, [dispatch, item.id])

  const handleRemove = useCallback(() => {
    dispatch(removeFromCart(item.id))
  }, [dispatch, item.id])

  return (
    <div className="flex gap-4 p-4 bg-white rounded-lg shadow-sm">
      <img
        src={item.thumbnail || item.images?.[0] || ''}
        alt={item.title}
        className="w-24 h-24 object-cover rounded"
        loading="lazy"
        width="96"
        height="96"
      />
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900">{item.title}</h3>
        <p className="text-gray-600 text-sm">${item.price} each</p>
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={item.quantity <= 1}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="w-10 text-center">{item.quantity}</span>
          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={item.quantity >= item.stock}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>
      <div className="flex flex-col items-end justify-between">
        <span className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</span>
        <button
          onClick={handleRemove}
          className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors"
        >
          Remove
        </button>
      </div>
    </div>
  )
})

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
    stock: PropTypes.number.isRequired,
    thumbnail: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
}

export default CartItem