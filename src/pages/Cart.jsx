import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity, selectCartItems, selectCartTotals } from '../store/slices/cartSlice'
import { memo, useCallback } from 'react'
import PropTypes from 'prop-types'
import { formatPrice, TAX_RATE } from '../utils/helpers'

const CartRow = memo(function CartRow({ item }) {
  const dispatch = useDispatch()

  const handleQuantityChange = useCallback((newQuantity) => {
    if (newQuantity < 1) return
    dispatch(updateQuantity({ id: item.id, quantity: newQuantity }))
  }, [dispatch, item.id])

  const handleRemove = useCallback(() => {
    dispatch(removeFromCart(item.id))
  }, [dispatch, item.id])

  return (
    <tr className="border-b border-gray-100">
      <td className="py-4 px-4">
        <div className="flex items-center gap-4">
          <img
            src={item.thumbnail || item.images?.[0] || ''}
            alt={item.title}
            className="w-16 h-16 object-cover rounded"
            loading="lazy"
            width="64"
            height="64"
          />
          <div>
            <h3 className="font-semibold text-gray-900">{item.title}</h3>
            <p className="text-gray-600 text-sm">${item.price} each</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4 text-center">
        <div className="flex items-center justify-center gap-2">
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
      </td>
      <td className="py-4 px-4 text-center font-medium text-gray-900">
        ${(item.price * item.quantity).toFixed(2)}
      </td>
      <td className="py-4 px-4 text-center">
        <button
          onClick={handleRemove}
          className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors"
        >
          Remove
        </button>
      </td>
    </tr>
  )
})

const cartItemPropTypes = {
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

CartRow.propTypes = cartItemPropTypes

const CartItemMobile = memo(function CartItemMobile({ item }) {
  const dispatch = useDispatch()

  const handleQuantityChange = useCallback((newQuantity) => {
    if (newQuantity < 1) return
    dispatch(updateQuantity({ id: item.id, quantity: newQuantity }))
  }, [dispatch, item.id])

  const handleRemove = useCallback(() => {
    dispatch(removeFromCart(item.id))
  }, [dispatch, item.id])

  return (
    <div className="flex gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
      <img
        src={item.thumbnail || item.images?.[0] || ''}
        alt={item.title}
        className="w-24 h-24 object-cover rounded flex-shrink-0"
        loading="lazy"
        width="96"
        height="96"
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 truncate">{item.title}</h3>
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
        <div className="flex justify-between items-center mt-2">
          <span className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</span>
          <button
            onClick={handleRemove}
            className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  )
})

CartItemMobile.propTypes = cartItemPropTypes

// Cart page: lists cart items with quantity controls and shows an order
// summary (subtotal, tax, shipping, total) with a checkout link.
export default function Cart() {
  const items = useSelector(selectCartItems)
  const { subtotal, tax, shipping, total } = useSelector(selectCartTotals)

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-8">
          <svg
            className="w-16 h-16 mx-auto text-gray-300 mb-4"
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
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
          <p className="text-gray-600 mb-6">Looks like you haven't added any products yet.</p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="md:hidden space-y-4">
              {items.map((item) => (
                <CartItemMobile key={item.id} item={item} />
              ))}
            </div>

            <div className="hidden md:block bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Product</th>
                      <th className="py-3 px-4 text-center text-sm font-semibold text-gray-700">Quantity</th>
                      <th className="py-3 px-4 text-center text-sm font-semibold text-gray-700">Total</th>
                      <th className="py-3 px-4 text-center text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <CartRow key={item.id} item={item} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({items.length} items)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax ({Math.round(TAX_RATE * 100)}%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="border-t pt-3 flex justify-between font-bold text-lg text-gray-900">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full px-6 py-4 bg-purple-600 text-white text-center rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                Proceed to Checkout
              </Link>

              <p className="mt-4 text-center text-sm text-gray-500">
                Taxes and shipping calculated based on your order.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}