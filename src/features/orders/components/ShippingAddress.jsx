
// import { MapPin, Phone, User } from "lucide-react";

// function ShippingAddress({ address = {} }) {
//   return (
//     <section className="rounded-xl border border-gray-200 bg-white p-5">
//       <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-900">
//         <MapPin size={21} className="text-blue-700" />
//         Shipping Address
//       </h3>

//       <div className="space-y-4">
//         {/* Recipient */}
//         <div className="flex items-start gap-3">
//           <User size={18} className="mt-0.5 shrink-0 text-gray-400" />

//           <div>
//             <p className="text-sm font-semibold text-gray-900">
//               {address.fullName || "Not provided"}
//             </p>
//           </div>
//         </div>

//         {/* Address */}
//         <div className="flex items-start gap-3">
//           <MapPin size={18} className="mt-0.5 shrink-0 text-gray-400" />

//           <div className="text-sm leading-6 text-gray-600">
//             {address.address && <p>{address.address}</p>}
//             <p>
//               {[address.city, address.country]
//                 .filter(Boolean)
//                 .join(", ")}
//             </p>

//             {address.postalCode && <p>{address.postalCode}</p>}
//           </div>
//         </div>

//         {/* Phone */}
//         <div className="flex items-center gap-3">
//           <Phone size={18} className="shrink-0 text-gray-400" />

//           <p className="text-sm text-gray-600">
//             {address.phone || "Not provided"}
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default ShippingAddress;

import { MapPin, Phone, User } from "lucide-react";

function ShippingAddress({ address = {} }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
        <MapPin size={21} className="text-blue-700 dark:text-blue-400" />
        Shipping Address
      </h3>

      <div className="space-y-4">
        {/* Recipient */}
        <div className="flex items-start gap-3">
          <User
            size={18}
            className="mt-0.5 shrink-0 text-gray-400 dark:text-slate-500"
          />

          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              {address.fullName || "Not provided"}
            </p>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start gap-3">
          <MapPin
            size={18}
            className="mt-0.5 shrink-0 text-gray-400 dark:text-slate-500"
          />

          <div className="text-sm leading-6 text-gray-600 dark:text-slate-300">
            {address.address && <p>{address.address}</p>}
            <p>
              {[address.city, address.country]
                .filter(Boolean)
                .join(", ")}
            </p>

            {address.postalCode && <p>{address.postalCode}</p>}
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3">
          <Phone
            size={18}
            className="shrink-0 text-gray-400 dark:text-slate-500"
          />

          <p className="text-sm text-gray-600 dark:text-slate-300">
            {address.phone || "Not provided"}
          </p>
        </div>
      </div>
    </section>
  );
}

export default ShippingAddress;

