

// import { useState } from 'react'
// import { Tag, X } from 'lucide-react'

// function CouponForm({
//     coupon,
//     onApply,
//     onRemove,
//     isApplying,
//     isRemoving,
//     error,
// }) {
//     const [code, setCode] = useState('')

//     const couponCode =
//         typeof coupon === 'string' ? coupon : coupon?.code

//     const handleSubmit = (event) => {
//         event.preventDefault()

//         if (!code.trim()) return

//         onApply(code.trim().toUpperCase())
//     }

//     return (
//         <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">

//             <div className="mb-4 flex items-center gap-2">
//                 <h4 className="text-base font-semibold text-gray-900 dark:text-white">
//                     Coupon Code
//                 </h4>

//                 <Tag size={18} className="text-gray-600 dark:text-slate-400" />
//             </div>

            

//             {couponCode ? (
//                 <div className="flex items-center justify-between gap-3 rounded-lg bg-green-800 px-4 py-3 text-white dark:bg-[#183D32]">
//                     <div className="flex min-w-0 items-center gap-3">
//                         <Tag size={18} className="shrink-0 text-green-200 dark:text-[#A7D8BE]" />

//                         <div className="min-w-0">
//                             <p className="truncate text-sm font-semibold">
//                                 {couponCode}
//                             </p>

//                             <p className="text-xs text-green-200 dark:text-[#A7D8BE]">
//                                 Coupon applied
//                             </p>
//                         </div>
//                     </div>

//                     <button
//                         type="button"
//                         onClick={onRemove}
//                         disabled={isRemoving}
//                         aria-label="Remove applied coupon"
//                         className="shrink-0 rounded-md p-1.5 text-green-100 transition-colors duration-200 hover:bg-green-700 hover:text-white disabled:cursor-pointer disabled:opacity-50 dark:hover:bg-green-800"
//                     >
//                         {isRemoving ? (
//                             <span className="text-xs">...</span>
//                         ) : (
//                             <X size={18} />
//                         )}
//                     </button>
//                 </div>
//             ) : (
//                 <form onSubmit={handleSubmit}>
//                     <div className="flex flex-row gap-2">
//                         <input
//                             type="text"
//                             value={code}
//                             onChange={(event) => setCode(event.target.value)}
//                             placeholder="Enter coupon code"
//                             disabled={isApplying}
//                             className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-3 text-sm text-slate-700 outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 disabled:cursor-not-allowed dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:placeholder:text-slate-400"
//                         />

//                         <button
//                             type="submit"
//                             disabled={isApplying || !code.trim()}
//                             className="shrink-0 rounded-lg border border-brand-600 bg-transparent px-4 py-3 text-sm font-semibold text-brand-600 transition-all duration-200 hover:bg-brand-50 disabled:cursor-pointer disabled:opacity-50 dark:hover:bg-brand-900/20"
//                         >
//                             {isApplying ? 'Applying...' : 'Apply'}
//                         </button>
//                     </div>
//                 </form>
//             )}

//             {error && (
//                 <p className="mt-3 text-xs text-red-600 dark:text-red-400">
//                     {error}
//                 </p>
//             )}
//         </div>
//     )
// }

// export default CouponForm

import { useState } from 'react'
import { Tag, X } from 'lucide-react'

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
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">

            <div className="mb-4 flex items-center gap-2">
                <h4 className="text-base font-semibold text-gray-900 dark:text-white">
                    Coupon Code
                </h4>

                <Tag size={18} className="text-gray-600 dark:text-slate-400" />
            </div>

            {couponCode ? (
                <div className="flex items-center justify-between gap-3 rounded-lg bg-green-50 p-3 transition-colors duration-200 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/30">

                    <div className="flex min-w-0 items-center gap-2">
                        <Tag
                            size={16}
                            className="shrink-0 text-green-700 dark:text-green-400"
                        />

                        <span className="truncate text-sm font-medium text-green-700 dark:text-green-400">
                            Coupon "{couponCode}" applied
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={onRemove}
                        disabled={isRemoving}
                        aria-label="Remove applied coupon"
                        className="shrink-0 rounded-md p-1 text-red-500 transition-colors duration-200 hover:bg-red-100 hover:text-red-600 disabled:cursor-pointer disabled:opacity-50 dark:hover:bg-red-900/30 dark:hover:text-red-400"
                    >
                        {isRemoving ? (
                            <span className="text-xs">...</span>
                        ) : (
                            <X size={16} />
                        )}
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
                            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-3 text-sm text-slate-700 outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 disabled:cursor-not-allowed dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:placeholder:text-slate-400"
                        />

                        <button
                            type="submit"
                            disabled={isApplying || !code.trim()}
                            className="shrink-0 rounded-lg border border-blue-800 bg-transparent px-4 py-3 text-sm font-semibold text-blue-800 transition-all duration-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-100 dark:hover:bg-blue-900/20"
                        >
                            {isApplying ? 'Applying...' : 'Apply'}
                        </button>
                    </div>
                </form>
            )}

            {error && (
                <p className="mt-3 text-xs text-red-600 dark:text-red-400">
                    {error}
                </p>
            )}
        </div>
    )
}

export default CouponForm


