import { Trash } from "lucide-react";
function CartItem({
    item,
    onQuantityChange,
    onRemove,
    isUpdating,
    isRemoving,
}) {
    const formatPrice = (price) =>
        new Intl.NumberFormat('en-EG', {
            style: 'currency',
            currency: 'EGP',
        }).format(price)

    const handleDecrease = () => {
        if (item.quantity > 1) {
            onQuantityChange(item.product, item.quantity - 1)
        }
    }

    const handleIncrease = () => {
        onQuantityChange(item.product, item.quantity + 1)
    }

    return (
        <div className="flex flex-row items-center gap-3 border-b border-gray-200 py-6 dark:border-slate-700">

            {/* Product information */}
            <div className="flex flex-1 items-center gap-4">

                <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-lg object-cover"
                />

                <div className="flex flex-col gap-2">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {item.name}
                    </h3>

                    <p className="text-sm text-brand-600">
                        {formatPrice(item.price)} 
                    </p>

                    {/* Quantity controls */}
                    <div className="flex w-fit items-center gap-1">

                        <button
                            type="button"
                            onClick={handleDecrease}
                            disabled={item.quantity <= 1 || isUpdating || isRemoving}
                            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                            −
                        </button>

                        <span className="min-w-10 text-center text-xs font-medium text-gray-900 dark:text-white">
                            {item.quantity}
                        </span>

                        <button
                            type="button"
                            onClick={handleIncrease}
                            disabled={isUpdating || isRemoving}
                            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                            +
                        </button>

                    </div>
                </div>
            </div>

            {/* Remove button and line total */}
            <div className="flex shrink-0 flex-col items-end justify-center gap-3">

                <button
                    type="button"
                    onClick={() => onRemove(item.product)}
                    disabled={isRemoving || isUpdating}
                    aria-label={`Remove ${item.name} from cart`}
                    className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-red-950 dark:hover:text-red-400"
                >
                    <Trash size={21} />

                </button>

                <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {formatPrice(item.price * item.quantity)}
                </p>

            </div>
        </div>
    )
}

export default CartItem
