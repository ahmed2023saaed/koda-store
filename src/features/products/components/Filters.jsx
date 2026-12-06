import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const sortOptions = [
  { label: 'Default', value: '' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Top Rated', value: 'rating' },
]
const categories = [
  { label: 'All', value: '' },
  { label: 'Electronics', value: 'electronics' },
  { label: 'Phones', value: 'phones' },
]

function Filters({ filters, onChange, onClear }) {
  const [sortOpen, setSortOpen] = useState(false)
const currentSort = sortOptions.find((o) => o.value === filters.sort)
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="mb-2 text-base font-semibold dark:text-slate-200">Category</h3>
        <div className="space-y-1.5">
          {categories.map((c) => (
            <label key={c.label} className="flex cursor-pointer items-center gap-3">
              <input
                type="radio"
                name="category"
                checked={filters.category === c.value}
                onChange={() => onChange('category', c.value)}
                className="h-4 w-4 accent-brand-600"
              />
              <span className="text-slate-600 dark:text-slate-300">{c.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold dark:text-slate-200">Price Range</h3>
        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => onChange('minPrice', e.target.value)}
           className="w-full rounded-lg border border-gray-200 bg-white p-2 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:[color-scheme:light]"
          />
          <input
            type="number"
            min="0"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => onChange('maxPrice', e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white p-2 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:[color-scheme:light]"
          />
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold dark:text-slate-200">Sort By</h3>
       <div className="relative">
  <button
    type="button"
    onClick={() => setSortOpen((v) => !v)}
    className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white p-2 focus:ring-1 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
  >
    {currentSort?.label}
    <ChevronDown size={16} />
  </button>

  {sortOpen && (
    <ul className="absolute bottom-full z-10 mb-1 w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
      {sortOptions.map((o) => (
        <li
          key={o.value}
          onClick={() => {
            onChange('sort', o.value)
            setSortOpen(false)
          }}
          className={`cursor-pointer px-3 py-1.5 text-sm hover:bg-blue-500 hover:text-white
            ${filters.sort === o.value ? 'bg-blue-500 text-white' : ''}`}
        >
          {o.label}
        </li>
      ))}
    </ul>
  )}
</div>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="w-full rounded-lg border border-brand-600 py-2 text-brand-600 hover:bg-brand-50 dark:hover:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-500"
      >
        Clear All Filters
      </button>
    </div>
  )
}

export default Filters
