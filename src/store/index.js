import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './slices/cartSlice'
import searchReducer from './slices/searchSlice'

// Key used to persist the cart across page refreshes in localStorage.
const CART_STORAGE_KEY = 'shoppy-globe-cart'

// Reads the previously saved cart from localStorage so state survives a refresh.
// Falls back to an empty cart if nothing is stored or parsing fails.
function loadPersistedCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

// Central Redux store combining the cart and search slices.
// The cart is rehydrated from localStorage at startup.
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    search: searchReducer,
  },
  preloadedState: {
    cart: { items: loadPersistedCart() },
  },
})

// Subscribe to store changes and mirror the cart items to localStorage,
// keeping the cart consistent across page reloads. Errors are swallowed
// so a full/unavailable storage never crashes the app.
store.subscribe(() => {
  try {
    const items = store.getState().cart.items
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Ignore write failures (e.g. private browsing or storage full)
  }
})
