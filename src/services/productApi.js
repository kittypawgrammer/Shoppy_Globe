const BASE_URL = 'https://dummyjson.com/products'

export async function fetchProducts() {
  const response = await fetch(BASE_URL)
  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }
  const data = await response.json()
  return data.products
}

export async function fetchProductById(id) {
  const response = await fetch(`${BASE_URL}/${id}`)
  if (!response.ok) {
    throw new Error(`Failed to fetch product with id ${id}`)
  }
  return response.json()
}