import { useEffect, useState } from 'react'
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import api from '../../../config/api'
import ProductCard from '../../../components/common/ProductCard'

const PAGE_SIZE = 12

function useDebounced(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

function fetchProducts({ pageParam, filters }) {
  const params = { page: pageParam, limit: PAGE_SIZE }

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== '' && value != null) params[key] = value
  })

  return api.get('/products/search', { params })
}

function ProductGrid({ filters }) {
  const debouncedFilters = useDebounced(filters)

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['products', debouncedFilters],
    queryFn: ({ pageParam }) =>
      fetchProducts({ pageParam, filters: debouncedFilters }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.currentPage < lastPage.totalPages
        ? lastPage.currentPage + 1
        : undefined,
    placeholderData: keepPreviousData,
  })

  const products = data?.pages.flatMap((page) => page.products) ?? []

  if (isLoading) {
    return <p className="py-20 text-center text-gray-500">Loading products...</p>
  }

  if (isError) {
    return (
      <p className="py-20 text-center text-red-500">
        {error?.message || 'Failed to load products'}
      </p>
    )
  }

  if (products.length === 0) {
    return <p className="py-20 text-center text-gray-500">No products found</p>
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {hasNextPage && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="rounded-lg px-6 py-2 text-brand-600 hover:bg-brand-50 disabled:opacity-50"
          >
            {isFetchingNextPage ? 'Loading...' : 'Load More'}
          </button>
        </div>
      )}
    </>
  )
}

export default ProductGrid