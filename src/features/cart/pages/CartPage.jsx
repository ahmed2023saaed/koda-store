
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { CircleCheck } from "lucide-react";

import useCart from "../hooks/useCart";
import useUpdateCartItem from "../hooks/useUpdateCartItem";
import useRemoveCartItem from "../hooks/useRemoveCartItem";
import useApplyCoupon from "../hooks/useApplyCoupon";
import useRemoveCoupon from "../hooks/useRemoveCoupon";

import Loader from "../../../components/common/Loader";
import CartList from "../components/CartList";
import CouponForm from "../components/CouponForm";
import OrderSummary from "../components/OrderSummary";

function CartPage() {
  const navigate = useNavigate();

  // Fetch cart data
  const cartQuery = useCart();

  // Cart mutations
  const updateMutation = useUpdateCartItem();
  const removeMutation = useRemoveCartItem();
  const applyCouponMutation = useApplyCoupon();
  const removeCouponMutation = useRemoveCoupon();

  const cart = cartQuery.data;

  const items = cart?.items || [];
  const subtotal = cart?.subtotal || 0;
  const discountAmount = cart?.discountAmount || 0;
  const coupon = cart?.coupon || null;

  // Update product quantity
  const handleQuantityChange = (productId, quantity) => {
    updateMutation.mutate({ productId, quantity });
  };

  // Remove product
  const handleRemoveItem = (productId) => {
    removeMutation.mutate(productId, {
      onSuccess: () => {
        toast.success("Product removed from cart!", {
          icon: <CircleCheck size={22} fill="#16a34a" color="white" />,
        });
      },
    });
  };

  // Apply coupon
  const handleApplyCoupon = (code) => {
    applyCouponMutation.mutate(code, {
      onSuccess: () => {
        toast.success("Coupon applied successfully!", {
          icon: <CircleCheck size={22} fill="#16a34a" color="white" />,
        });
      },
    });
  };

  // Remove coupon
  const handleRemoveCoupon = () => {
    removeCouponMutation.mutate(undefined, {
      onSuccess: () => {
        toast.success("Coupon removed successfully!", {
          icon: <CircleCheck size={22} fill="#16a34a" color="white" />,
        });
      },
    });
  };

  // Navigation
  const handleContinueShopping = () => {
    navigate("/products");
  };

  const handleProceedToCheckout = () => {
    navigate("/checkout");
  };

  // Loading state
  if (
    cartQuery.isLoading ||
    updateMutation.isPending ||
    removeMutation.isPending ||
    applyCouponMutation.isPending ||
    removeCouponMutation.isPending
  ) {
    return <Loader />;
  }

  // Error state
  if (cartQuery.isError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6">
        <p className="text-center text-red-600">
          {cartQuery.error?.data?.message ||
            cartQuery.error?.message ||
            "Unable to load your cart. Please try again."}
        </p>

        <button
          type="button"
          onClick={() => cartQuery.refetch()}
          className="rounded-lg bg-blue-700 px-6 py-2 font-semibold text-white transition hover:bg-blue-800"
        >
          Try Again
        </button>
      </div>
    );
  }

  const hasItems = items.length > 0;

  const updatingProductId = updateMutation.isPending
    ? updateMutation.variables?.productId
    : null;

  const removingProductId = removeMutation.isPending
    ? removeMutation.variables
    : null;

  const couponError =
    applyCouponMutation.error?.data?.message ||
    applyCouponMutation.error?.message ||
    null;

  return (
    <div className="w-full bg-slate-50 px-6 py-3 text-gray-900 dark:bg-slate-900 dark:text-slate-100 sm:px-8 lg:px-12">
      {hasItems && (
        <div className="mb-5">
          <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
            Shopping Cart
          </h2>
        </div>
      )}

      {!hasItems ? (
        <div className="flex min-h-[55vh] flex-col items-center justify-center px-6 text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-surface-card">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gray-500 dark:text-slate-400"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </div>

          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
            Your cart is empty
          </h2>

          <p className="text-sm text-gray-500 dark:text-slate-400">
            Looks like you haven't added anything to your cart yet.
          </p>

          <p className="text-sm text-gray-500 dark:text-slate-400">
            Start shopping and find something you love.
          </p>

          <button
            type="button"
            onClick={handleContinueShopping}
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-800 hover:shadow-md active:scale-95 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3 lg:gap-8">
          {/* Left section */}
          <div className="space-y-6 lg:col-span-2">
            <CartList
              items={items}
              onQuantityChange={handleQuantityChange}
              onRemove={handleRemoveItem}
              updatingProductId={updatingProductId}
              removingProductId={removingProductId}
            />

            <CouponForm
              coupon={coupon}
              onApply={handleApplyCoupon}
              onRemove={handleRemoveCoupon}
              isApplying={applyCouponMutation.isPending}
              isRemoving={removeCouponMutation.isPending}
              error={couponError}
            />

            <div className="flex justify-start pb-2 lg:pb-8">
              <button
                type="button"
                onClick={handleContinueShopping}
                className="text-xs font-medium text-blue-700 transition hover:text-blue-900"
              >
                ← Continue Shopping
              </button>
            </div>
          </div>

          {/* Right section */}
          <div >
            <OrderSummary
              subtotal={subtotal}
              discountAmount={discountAmount}
              coupon={coupon}
              hasItems={hasItems}
              onProceedToCheckout={handleProceedToCheckout}
              onContinueShopping={handleContinueShopping}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
