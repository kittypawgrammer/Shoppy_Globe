import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './slices/cartSlice'
import searchReducer from './slices/searchSlice'

const CART_STORAGE_KEY = 'shoppy-globe-cart'

function loadPersistedCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    search: searchReducer,
  },
  preloadedState: {
    cart: { items: loadPersistedCart() },
  },
})

store.subscribe(() => {
  try {
    const items = store.getState().cart.items
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Ignore write failures (e.g. private browsing or storage full)
  }
})