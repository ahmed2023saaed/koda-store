
import CartItem from './CartItem'

function CartList({
    items,
    onQuantityChange,
    onRemove,
    updatingProductId,
    removingProductId,
}) {
    if (!items || items.length === 0) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center dark:border-slate-700 dark:bg-surface-card">
                <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                    Your cart is empty
                </h2>

                <p className="text-gray-500 dark:text-slate-400">
                    Looks like you haven't added any products yet.
                </p>
            </div>
        )
    }

    return (
        <div className="rounded-xl border border-gray-200 bg-white px-6 dark:border-slate-700 dark:bg-surface-card">
            {items.map((item) => (
                <CartItem
                    key={item._id}
                    item={item}
                    onQuantityChange={onQuantityChange}
                    onRemove={onRemove}
                    isUpdating={updatingProductId === item.product}
                    isRemoving={removingProductId === item.product}
                />
            ))}
        </div>
    )
}

export default CartList
