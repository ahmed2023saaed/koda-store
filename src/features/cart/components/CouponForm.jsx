
import { useState } from 'react'
import { Tag } from 'lucide-react'
function CouponForm({
    coupon,
    onApply,
    onRemove,
    isApplying,
    isRemoving,
    error,
}) {
    const [code, setCode] = useState('')

    const couponCode =
        typeof coupon === 'string' ? coupon : coupon?.code

    const handleSubmit = (event) => {
        event.preventDefault()

        if (!code.trim()) return

        onApply(code.trim().toUpperCase())
    }

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-4">

            <div className="mb-4 flex items-center gap-2">
                <h4 className="text-base font-semibold text-gray-900">
                    Coupon Code
                </h4>

                <Tag size={18} className="text-gray-600" />
            </div>

            {couponCode ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="text-xs text-gray-500">
                            Applied coupon
                        </p>

                        <p className="font-semibold text-sm text-green-700">
                            {couponCode}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onRemove}
                        disabled={isRemoving}
                        className="rounded-lg border border-red-200 px-4 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                    >
                        {isRemoving ? 'Removing...' : 'Remove'}
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <div className="flex flex-row gap-2">
                        <input
                            type="text"
                            value={code}
                            onChange={(event) => setCode(event.target.value)}
                            placeholder="Enter coupon code"
                            disabled={isApplying}
                            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />

                        <button
                            type="submit"
                            disabled={isApplying || !code.trim()}
                            className="shrink-0 rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            {isApplying ? 'Applying...' : 'Apply'}
                        </button>
                    </div>
                </form>
            )}

            {error && (
                <p className="mt-3 text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    )
}

export default CouponForm
