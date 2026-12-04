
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
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <h2 className="mb-2 text-xl font-semibold text-gray-900">
                    Your cart is empty
                </h2>

                <p className="text-gray-500">
                    Looks like you haven't added any products yet.
                </p>
            </div>
        )
    }

    return (
        <div className="rounded-xl border border-gray-200 bg-white px-6">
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
