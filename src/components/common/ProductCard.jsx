import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import RatingStars from './RatingStars'
// import cartStore from '../../store/cartStore'
import useAddCartItem from '../../features/cart/hooks/useAddCartItem'

const formatPrice = (n) => `EGP ${Number(n).toLocaleString('en-US')}`

function ProductCard({ product, isWishlisted = false, onToggleWishlist }) {
  // const addToCart = cartStore((state) => state.addToCart)
  const addCartMutation = useAddCartItem()
  const [adding, setAdding] = useState(false)

  const inStock = product.stock > 0
  const hasDiscount =
    product.discountPrice && product.discountPrice < product.price
  const currentPrice = hasDiscount ? product.discountPrice : product.price
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0

  // const handleAddToCart = async () => {
  //   if (adding) return
  //   setAdding(true)
  //   try {
  //     await addToCart(product)
  //     toast.success('Added to cart')
  //   } catch (err) {
  //     toast.error(err?.message || 'Could not add to cart')
  //   } finally {
  //     setAdding(false)
  //   }
  // }
  const handleAddToCart = async () => {
    if (adding) return

    setAdding(true)

    try {
      await addCartMutation.mutateAsync({
        productId: product._id,
        quantity: 1,
      })

      toast.success('Added to cart')
    } catch (err) {
      toast.error(err?.message || 'Could not add to cart')
    } finally {
      setAdding(false)
    }
  }
  const handleToggleWishlist = () => {
    if (!onToggleWishlist) return
    onToggleWishlist(product)
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist')
  }
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900">
      <div className={`relative ${inStock ? 'bg-slate-100 dark:bg-slate-800' : 'bg-gray-300 dark:bg-slate-900'}`}>
        <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between">
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs text-brand-700 dark:bg-slate-800 dark:text-brand-400">
            {product.category}
          </span>
          <div className="flex items-center gap-2">
            {hasDiscount && (
              <span className="rounded-full bg-red-50 px-2 py-1 text-xs text-red-500 dark:bg-red-950 dark:text-red-400">
                -{discountPercent}%
              </span>
            )}
            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label="Toggle wishlist"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white dark:bg-slate-800 text-lg shadow ${isWishlisted ? 'text-red-500' : 'text-gray-400'
                }`}
            >
              {isWishlisted ? '♥️' : '♡'}
            </button>
          </div>
        </div>

        <Link to={`/products/${product._id}`} className="group block overflow-hidden">
          <div className="flex h-64 items-center justify-center p-6">
            <img
              src={product.images?.[0]?.url}
              alt={product.name}
              className="max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>

        {!inStock && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="rounded-full bg-white px-3 py-1 text-sm text-red-500 shadow dark:bg-slate-900 dark:text-red-400">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4 border-t border-gray-100 dark:border-slate-700">
        <Link to={`/products/${product._id}`} className="line-clamp-2 font-medium dark:text-white">
          {product.name}
        </Link>

        <RatingStars rating={product.averageRating} count={product.numReviews} />

        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2">
          <span className="whitespace-nowrap text-xl font-bold text-brand-600">
            {formatPrice(currentPrice)}
          </span>
          {hasDiscount && (
            <del className="whitespace-nowrap text-sm text-gray-400">{formatPrice(product.price)}</del>
          )}
        </div>

        <button
          type="button"
          disabled={!inStock || adding}
          onClick={handleAddToCart}
          className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-600 py-2 text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
        >
          {adding && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          )}
          {!inStock ? 'Out of Stock' : adding ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
