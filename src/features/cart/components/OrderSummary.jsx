

function OrderSummary({
    subtotal = 0,
    discountAmount = 0,
    coupon,
    hasItems,
    onProceedToCheckout,
    onContinueShopping,
}) {
    const formatPrice = (price) =>
        new Intl.NumberFormat('en-EG', {
            style: 'currency',
            currency: 'EGP',
        }).format(price)

    const formatTax = (price) =>
        new Intl.NumberFormat('en-EG', {
            style: 'currency',
            currency: 'EGP',
            maximumFractionDigits: 0,
        }).format(price)

    // Free shipping when subtotal is 1,000 EGP or more
    const shipping = subtotal >= 1000 ? 0 : 50

    // VAT is calculated after applying the coupon discount
    const discountedSubtotal = Math.max(
        subtotal - discountAmount,
        0
    )

    const tax = Math.round(discountedSubtotal * 0.14)

    // Final amount
    const total = discountedSubtotal + shipping + tax

    const couponCode =
        typeof coupon === 'string' ? coupon : coupon?.code

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-slate-700 dark:bg-surface-card">
            <h3 className="mb-6 text-lg font-bold text-gray-900 dark:text-white">
                Order Summary
            </h3>

            <div className="space-y-4">
                {/* Subtotal */}
                <div className="flex justify-between gap-4">
                    <span className="text-sm text-gray-600 dark:text-slate-400">
                        Subtotal
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {formatPrice(subtotal)}
                    </span>
                </div>

                {/* Discount */}
                {couponCode && (
                    <div className="flex justify-between gap-4">
                        <span className="text-sm text-green-700 dark:text-green-400">
                            Discount ({couponCode})
                        </span>

                        <span className="text-sm font-semibold text-green-700 dark:text-green-400">
                            -{formatPrice(discountAmount)}
                        </span>
                    </div>
                )}

                {/* Shipping */}
                <div className="flex justify-between gap-4">
                    <span className="text-sm text-gray-600 dark:text-slate-400">
                        Shipping
                    </span>

                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {shipping === 0 ? 'Free' : formatPrice(shipping)}
                    </span>
                </div>

                {/* VAT */}
                <div className="flex justify-between gap-4">
                    <span className="text-sm text-gray-600 dark:text-slate-400">
                        VAT (14%)
                    </span>

                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {formatTax(tax)}
                    </span>
                </div>

                <div className="border-t border-gray-200 pt-4 dark:border-slate-700">
                    <div className="flex justify-between gap-4">
                        <span className="text-base font-bold text-gray-900 dark:text-white">
                            Total
                        </span>

                        <span className="text-lg font-bold text-brand-600">
                            {formatPrice(total)}
                        </span>
                    </div>
                </div>
            </div>

            {/* Checkout button */}
            <button
                type="button"
                onClick={onProceedToCheckout}
                disabled={!hasItems}
                className="mt-7 w-full rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
                Proceed to Checkout
            </button>

            <button
                type="button"
                onClick={onContinueShopping}
                className="mt-4 w-full text-center text-xs font-medium text-blue-700 transition hover:text-blue-900"
            >
                Continue Shopping
            </button>
        </div>
    )
}

export default OrderSummary

