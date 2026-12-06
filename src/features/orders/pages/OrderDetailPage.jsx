
// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import toast from "react-hot-toast";
// import { CircleX } from "lucide-react";
// import useOrder from "../hooks/useOrder";
// import useCancelOrder from "../hooks/useCancelOrder";

// import Loader from "../../../components/common/Loader";

// import OrderProgress from "../components/OrderProgress";
// import OrderItems from "../components/OrderItems";
// import ShippingAddress from "../components/ShippingAddress";
// import PaymentDetails from "../components/PaymentDetails";
// import CancelOrderModal from "../components/CancelOrderModal";

// function OrderDetailPage() {
//   const { id } = useParams();

//   const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

//   // Fetch order details
//   const orderQuery = useOrder(id);
//   useEffect(() => {
//     if (orderQuery.isError) {
//       toast.error("Failed to load order");
//     }
//   }, [orderQuery.isError]);

//   // Cancel order mutation
//   const cancelMutation = useCancelOrder();

//   const order = orderQuery.data?.order;

//   // Normalize order status
//   const normalizedStatus = order?.status?.toLowerCase().trim();

//   // Only pending and confirmed orders can be cancelled.
//   const canCancelOrder = ["pending", "confirmed"].includes(
//     normalizedStatus
//   );

//   // Format order status for display
//   const formatStatus = (status) => {
//     if (!status) return "Unknown";

//     return status
//       .replace(/[_-]/g, " ")
//       .replace(/\b\w/g, (letter) => letter.toUpperCase());
//   };

//   // Status badge colors
//   const getStatusStyles = (status) => {
//     switch (status) {
//       case "pending":
//         return "bg-yellow-50 text-yellow-700";
//       case "confirmed":
//         return "bg-blue-50 text-blue-700";
//       case "processing":
//         return "bg-indigo-50 text-indigo-700";
//       case "shipped":
//         return "bg-purple-50 text-purple-700";
//       case "delivered":
//         return "bg-green-50 text-green-700";
//       case "cancelled":
//       case "canceled":
//       case "returned":
//         return "bg-red-50 text-red-700";
//       default:
//         return "bg-gray-100 text-gray-700";
//     }
//   };

//   // Confirm order cancellation
//   const handleCancelOrder = () => {
//     cancelMutation.mutate(order._id, {
//       onSuccess: () => {
//         setIsCancelModalOpen(false);
//         toast.success("Order canceled successfully");
//       },
//       onError: (error) => {
//         toast.error(
//           error?.data?.message ||
//           error?.message ||
//           "Unable to cancel this order. Please try again."
//         );
//       },
//     });
//   };

//   // Loading state
//   if (orderQuery.isLoading) {
//     return <Loader />;
//   }

//   // Error state
//   if (orderQuery.isError || !order) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center px-6">
//         <p className="text-center text-red-600">
//           Unable to load order details.
//         </p>
//       </div>
//     );
//   }
 

//   const orderNumber = order._id.slice(-8);

//   return (
//     <div className="mx-auto w-full max-w-5xl px-8 py-8 sm:px-10 md:px-12 lg:px-12">
//       {/* Page header */}
//       <div className="mb-7 flex items-center justify-between gap-6">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">
//             Order Details
//           </h1>

//           <p className="mt-1 text-sm text-gray-500">
//             Order #{orderNumber}
//           </p>
//         </div>

//         {/* Order status */}
//         <span
//           className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyles(
//             normalizedStatus
//           )}`}
//         >
//           {formatStatus(normalizedStatus)}
//         </span>
//       </div>

//       {/* Order progress */}
//       <div className="mb-6">
//         <OrderProgress status={normalizedStatus} />
//       </div>

//       {/* Ordered items */}
//       <div className="mb-6">
//         <OrderItems items={order.items || []} />
//       </div>

//       {/* Shipping and payment */}
//       <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
//         <ShippingAddress address={order.shippingAddress || {}} />

//         <PaymentDetails
//           paymentMethod={order.paymentMethod}
//           totalPrice={order.totalPrice}
//           createdAt={order.createdAt}
//         />
//       </div>

//       {/* Cancel order button */}
//       {canCancelOrder && (
//         <div className="mt-8 flex justify-center">
//           <button
//             type="button"
//             onClick={() => setIsCancelModalOpen(true)}
//             disabled={cancelMutation.isPending}
//             className="flex items-center justify-center gap-2 rounded-lg border border-red-600 px-8 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             <CircleX size={18} />
//             Cancel Order
//           </button>
//         </div>
//       )}

//       {/* Cancellation confirmation modal */}
//       <CancelOrderModal
//         isOpen={isCancelModalOpen}
//         onClose={() => setIsCancelModalOpen(false)}
//         onConfirm={handleCancelOrder}
//         isLoading={cancelMutation.isPending}
//       />
//     </div>
//   );
// }

// export default OrderDetailPage;


import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { CircleX } from "lucide-react";
import useOrder from "../hooks/useOrder";
import useCancelOrder from "../hooks/useCancelOrder";

import Loader from "../../../components/common/Loader";

import OrderProgress from "../components/OrderProgress";
import OrderItems from "../components/OrderItems";
import ShippingAddress from "../components/ShippingAddress";
import PaymentDetails from "../components/PaymentDetails";
import CancelOrderModal from "../components/CancelOrderModal";

function OrderDetailPage() {
  const { id } = useParams();

  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  // Fetch order details
  const orderQuery = useOrder(id);

  useEffect(() => {
    if (orderQuery.isError) {
      toast.error("Failed to load order");
    }
  }, [orderQuery.isError]);

  // Cancel order mutation
  const cancelMutation = useCancelOrder();

  const order = orderQuery.data?.order;

  // Normalize order status
  const normalizedStatus = order?.status?.toLowerCase().trim();

  // Only pending and confirmed orders can be cancelled.
  const canCancelOrder = ["pending", "confirmed"].includes(
    normalizedStatus
  );

  // Format order status for display
  const formatStatus = (status) => {
    if (!status) return "Unknown";

    return status
      .replace(/[_-]/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  // Status badge colors
  const getStatusStyles = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "confirmed":
        return "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
      case "processing":
        return "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400";
      case "shipped":
        return "bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400";
      case "delivered":
        return "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      case "cancelled":
      case "canceled":
      case "returned":
        return "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-slate-800 dark:text-slate-300";
    }
  };

  // Confirm order cancellation
  const handleCancelOrder = () => {
    cancelMutation.mutate(order._id, {
      onSuccess: () => {
        setIsCancelModalOpen(false);
        toast.success("Order canceled successfully");
      },
      onError: (error) => {
        toast.error(
          error?.data?.message ||
          error?.message ||
          "Unable to cancel this order. Please try again."
        );
      },
    });
  };

  // Loading state
  if (orderQuery.isLoading) {
    return <Loader />;
  }

  // Error state
  if (orderQuery.isError || !order) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-6 dark:bg-slate-950">
        <p className="text-center text-red-600 dark:text-red-400">
          Unable to load order details.
        </p>
      </div>
    );
  }

  const orderNumber = order._id.slice(-8);

  return (
    <div className="mx-auto w-full max-w-5xl bg-slate-50 px-8 py-8 text-gray-900 dark:bg-slate-950 dark:text-slate-100 sm:px-10 md:px-12 lg:px-12">
      {/* Page header */}
      <div className="mb-7 flex items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Order Details
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
            Order #{orderNumber}
          </p>
        </div>

        {/* Order status */}
        <span
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyles(
            normalizedStatus
          )}`}
        >
          {formatStatus(normalizedStatus)}
        </span>
      </div>

      {/* Order progress */}
      <div className="mb-6">
        <OrderProgress status={normalizedStatus} />
      </div>

      {/* Ordered items */}
      <div className="mb-6">
        <OrderItems items={order.items || []} />
      </div>

      {/* Shipping and payment */}
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
        <ShippingAddress address={order.shippingAddress || {}} />

        <PaymentDetails
          paymentMethod={order.paymentMethod}
          totalPrice={order.totalPrice}
          createdAt={order.createdAt}
        />
      </div>

      {/* Cancel order button */}
      {canCancelOrder && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setIsCancelModalOpen(true)}
            disabled={cancelMutation.isPending}
            className="flex items-center justify-center gap-2 rounded-lg border border-red-600 px-8 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-500 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white"
          >
            <CircleX size={18} />
            Cancel Order
          </button>
        </div>
      )}

      {/* Cancellation confirmation modal */}
      <CancelOrderModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleCancelOrder}
        isLoading={cancelMutation.isPending}
      />
    </div>
  );
}

export default OrderDetailPage;

