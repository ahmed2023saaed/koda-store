import { useState } from 'react'
import Filters from '../components/Filters'
import ProductGrid from '../components/ProductGrid'

const initialFilters = {
  search: '',
  category: '',
  minPrice: '',
  maxPrice: '',
  sort: '',
}

function ProductsPage() {
  const [filters, setFilters] = useState(initialFilters)

  const update = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="relative mb-6">
        <svg
          className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-blue-500"
        />
      </div>

     <div className="flex flex-col gap-6 lg:flex-row">
  <aside className="w-full lg:w-64 lg:shrink-0">
          <Filters
            filters={filters}
            onChange={update}
            onClear={() => setFilters(initialFilters)}
          />
        </aside>

        <main className="min-w-0 flex-1">
          <ProductGrid filters={filters} />
        </main>
      </div>
    </div>
  )
}

export default ProductsPage