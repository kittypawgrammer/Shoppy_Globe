import { useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity } from '../store/slices/cartSlice'

export default function CartItem({ item }) {
  const dispatch = useDispatch()

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return
    dispatch(updateQuantity({ id: item.id, quantity: newQuantity }))
  }

  const handleRemove = () => {
    dispatch(removeFromCart(item.id))
  }

  return (
    <div className="flex gap-4 p-4 bg-white rounded-lg shadow-sm">
      <img
        src={item.thumbnail || item.images?.[0] || ''}
        alt={item.title}
        className="w-24 h-24 object-cover rounded"
        loading="lazy"
      />
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900">{item.title}</h3>
        <p className="text-gray-600 text-sm">${item.price} each</p>
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100"
            disabled={item.quantity <= 1}
          >
            -
          </button>
          <span className="w-10 text-center">{item.quantity}</span>
          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100"
          >
            +
          </button>
        </div>
      </div>
      <div className="flex flex-col items-end justify-between">
        <span className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</span>
        <button
          onClick={handleRemove}
          className="text-red-600 hover:text-red-800 text-sm font-medium"
        >
          Remove
        </button>
      </div>
    </div>
  )
}