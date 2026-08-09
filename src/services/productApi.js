// Base URL for the DummyJSON products API.
const BASE_URL = 'https://dummyjson.com/products'

// Fetches the full list of products and returns the array from the response.
// Throws an error so callers can surface a friendly failure message.
export async function fetchProducts() {
  const response = await fetch(BASE_URL)
  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }
  const data = await response.json()
  return data.products
}

// Fetches a single product by its id (used by the ProductDetail page).
// Throws an error for non-2xx responses or invalid ids.
export async function fetchProductById(id) {
  const response = await fetch(`${BASE_URL}/${id}`)
  if (!response.ok) {
    throw new Error(`Failed to fetch product with id ${id}`)
  }
  return response.json()
}
