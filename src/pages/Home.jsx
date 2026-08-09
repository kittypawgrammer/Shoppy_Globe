import ProductList from '../components/ProductList'

// Home page: renders the product catalog grid.
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main>
        <ProductList />
      </main>
    </div>
  )
}