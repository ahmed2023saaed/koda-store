const categories = [
  { label: 'All', value: '' },
  { label: 'Electronics', value: 'electronics' },
  { label: 'Phones', value: 'phones' },
]

function Filters({ filters, onChange, onClear }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 lg:flex-col">
      <div>
        <h3 className="mb-3 text-lg font-semibold">Category</h3>
        <div className="space-y-2">
          {categories.map((c) => (
            <label key={c.label} className="flex cursor-pointer items-center gap-3">
              <input
                type="radio"
                name="category"
                checked={filters.category === c.value}
                onChange={() => onChange('category', c.value)}
                className="h-4 w-4 accent-brand-600"
              />
              <span className="text-slate-600">{c.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold">Price Range</h3>
        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => onChange('minPrice', e.target.value)}
           className="w-full rounded-lg border border-gray-200 bg-white p-2 outline-none transition focus:border-blue-500"
          />
          <input
            type="number"
            min="0"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => onChange('maxPrice', e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white p-2 outline-none transition focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold">Sort By</h3>
        <select
          value={filters.sort}
          onChange={(e) => onChange('sort', e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-white p-2 outline-none transition focus:border-blue-500"
        >
          <option value="">Default</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="w-full rounded-lg border border-brand-600 py-2 text-brand-600 hover:bg-brand-50"
      >
        Clear All Filters
      </button>
    </div>
  )
}

export default Filters