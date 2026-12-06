
// import { useState } from "react";
// import { Package } from "lucide-react";

// const formatPrice = (price) =>
//   new Intl.NumberFormat("en-EG", {
//     style: "currency",
//     currency: "EGP",
//   }).format(price ?? 0);

// function OrderItem({ item }) {
//   const [imageError, setImageError] = useState(false);

//   const quantity = item.quantity ?? 0;
//   const price = item.price ?? 0;
//   const itemTotal = quantity * price;

//   return (
//     <div className="flex items-center gap-4 border-b border-gray-100 py-3 last:border-b-0 last:pb-0">
//       {/* Product image */}
//       <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white">
//         {item.image && !imageError ? (
//           <img
//             src={item.image}
//             alt={item.name || "Product"}
//             onError={() => setImageError(true)}
//             className="h-full w-full object-contain p-2"
//           />
//         ) : (
//           <span className="text-xs font-semibold tracking-wider text-gray-400">
//             ITEM
//           </span>
//         )}
//       </div>

//       {/* Product information */}
//       <div className="min-w-0 flex-1">
  
//         <p className="mt-2 text-sm text-gray-500">
//           QTY: {quantity} × {formatPrice(price)}
//         </p>
//       </div>

//       {/* Item total */}
//       <div className="shrink-0 text-right">
//         <p className="text-sm font-bold text-gray-900">
//           {formatPrice(itemTotal)}
//         </p>
//       </div>
//     </div>
//   );
// }

// function OrderItems({ items = [] }) {
//   return (
//     <section className="rounded-xl border border-gray-200 bg-white p-6">
//       <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-gray-900">
//         <Package size={21} className="text-blue-700" />
//         Items
//       </h3>

//       <div>
//         {items.map((item, index) => (
//           <OrderItem
//             key={item.product || item._id || index}
//             item={item}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

// export default OrderItems;

import { useState } from "react";
import { Package } from "lucide-react";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
  }).format(price ?? 0);

function OrderItem({ item }) {
  const [imageError, setImageError] = useState(false);

  const quantity = item.quantity ?? 0;
  const price = item.price ?? 0;
  const itemTotal = quantity * price;

  return (
    <div className="flex items-center gap-4 border-b border-gray-100 py-3 last:border-b-0 last:pb-0 dark:border-slate-700">
      {/* Product image */}
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-slate-600">
        {item.image && !imageError ? (
          <img
            src={item.image}
            alt={item.name || "Product"}
            onError={() => setImageError(true)}
            className="h-full w-full object-contain p-2"
          />
        ) : (
          <span className="text-xs font-semibold tracking-wider text-gray-400 dark:text-slate-500">
            ITEM
          </span>
        )}
      </div>

      {/* Product information */}
      <div className="min-w-0 flex-1">
        <p className="mt-2 text-sm text-gray-500 dark:text-slate-400">
          QTY: {quantity} × {formatPrice(price)}
        </p>
      </div>

      {/* Item total */}
      <div className="shrink-0 text-right">
        <p className="text-sm font-bold text-gray-900 dark:text-white">
          {formatPrice(itemTotal)}
        </p>
      </div>
    </div>
  );
}

function OrderItems({ items = [] }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
        <Package size={21} className="text-blue-700 dark:text-blue-400" />
        Items
      </h3>

      <div>
        {items.map((item, index) => (
          <OrderItem
            key={item.product || item._id || index}
            item={item}
          />
        ))}
      </div>
    </section>
  );
}

export default OrderItems;

