export const TAX_RATE = 0.08
export const SHIPPING_FEE = 10

export function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`
}

export function computeOrderTotals(items) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const shipping = subtotal > 0 ? SHIPPING_FEE : 0
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax + shipping
  return { subtotal, tax, shipping, total }
}
