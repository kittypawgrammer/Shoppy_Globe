import { useState, useEffect } from 'react'
import { fetchProducts } from '../services/productApi'

// Custom hook that fetches the product catalog on mount and tracks
// loading/error state so the UI can react to each phase.
export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Guard against setting state after unmount (prevents memory leaks
    // and race conditions if the component unmounts mid-request).
    let cancelled = false

    async function loadProducts() {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchProducts()
        if (!cancelled) {
          setProducts(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      cancelled = true
    }
  }, [])

  return { products, loading, error }
}
