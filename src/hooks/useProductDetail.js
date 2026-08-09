import { useState, useEffect } from 'react'
import { fetchProductById } from '../services/productApi'

// Custom hook that fetches a single product by id whenever the id changes
// (e.g. when navigating between ProductDetail routes). Tracks loading/error.
export function useProductDetail(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Guard against setting state after unmount and against stale responses
    // from a previously requested id (race condition safety).
    let cancelled = false

    async function loadProduct() {
      if (!id) return

      try {
        setLoading(true)
        setError(null)
        const data = await fetchProductById(id)
        if (!cancelled) {
          setProduct(data)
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

    loadProduct()

    return () => {
      cancelled = true
    }
  }, [id])

  return { product, loading, error }
}
