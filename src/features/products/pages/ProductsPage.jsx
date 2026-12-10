import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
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
  const [searchParams] = useSearchParams()
  const urlSearch = searchParams.get('search') || ''
  const urlCategory = searchParams.get('category') || ''

  const [filters, setFilters] = useState({
    ...initialFilters,
    search: urlSearch,
    category: urlCategory,
  })

  // Keep filters in sync when the URL changes (navbar search, category links)
  useEffect(() => {
    setFilters((prev) => ({ ...prev, search: urlSearch }))
  }, [urlSearch])

  useEffect(() => {
    setFilters((prev) => ({ ...prev, category: urlCategory }))
  }, [urlCategory])
  const [open, setOpen] = useState(false)

  const update = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="relative flex-1">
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
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
          />
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl border border-gray-200 bg-white p-3 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 lg:hidden"
        >
          <SlidersHorizontal size={20} />
        </button>
      </div>
      <div className="flex flex-col gap-6 lg:flex-row">
        <div
          onClick={() => setOpen(false)}
          className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden
      ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        />

        <aside
          className={`fixed right-0 top-0 z-50 h-full w-72 max-w-[85%] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
      bg-white dark:bg-slate-900 p-4 shadow-xl transition-transform duration-300
      ${open ? 'translate-x-0' : 'translate-x-full'}
      lg:static lg:z-auto lg:h-auto lg:w-64 lg:shrink-0 lg:translate-x-0
      lg:overflow-visible lg:bg-transparent lg:dark:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 text-slate-600 dark:text-slate-200 lg:hidden"
          >
            <X size={22} />
          </button>

          <div className="mt-6 lg:mt-0">
            <Filters
              filters={filters}
              onChange={update}
              onClear={() => setFilters(initialFilters)}
            />
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <ProductGrid filters={filters} />
        </main>
      </div>
    </div>

  )
}

export default ProductsPage
