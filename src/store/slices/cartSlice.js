import { createSlice } from '@reduxjs/toolkit'
import { computeOrderTotals } from '../../utils/helpers'

// Cart slice: manages the list of items added to the shopping cart.
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    // Adds a product to the cart, or increments its quantity if it already exists.
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id)
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ ...action.payload, quantity: 1 })
      }
    },
    // Removes a product from the cart entirely by its id.
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload)
    },
    // Updates the quantity of a product, never allowing it to drop below 1.
    updateQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload.id)
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity)
      }
    },
    // Empties the cart (used after an order is placed).
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions

// Selectors: read derived cart data from the store.
export const selectCartItems = (state) => state.cart.items

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0)

export const selectCartTotals = (state) => computeOrderTotals(state.cart.items)

export default cartSlice.reducer