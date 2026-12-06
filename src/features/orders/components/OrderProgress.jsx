


// import { CircleCheckBig, Circle } from "lucide-react";

// const stages = [
//   "Pending",
//   "Confirmed",
//   "Processing",
//   "Shipped",
//   "Delivered",
// ];

// function OrderProgress({ status }) {
//   const normalizedStatus = status?.toLowerCase().trim();

//   if (
//     ["cancelled", "canceled", "returned"].includes(normalizedStatus)
//   ) {
//     return null;
//   }

//   const currentStage = stages.findIndex(
//     (stage) => stage.toLowerCase() === normalizedStatus
//   );

//   const activeIndex = currentStage === -1 ? 0 : currentStage;

//   const progressWidth = `${(activeIndex / (stages.length - 1)) * 100}%`;

//   return (
//     <section className="rounded-xl border border-gray-200 bg-white p-5">
//       <h3 className="mb-8 text-lg font-bold text-gray-900">
//         Order Progress
//       </h3>

//       <div className="relative">
 
//         {/* Continuous progress line */}
//         <div className="absolute left-0 right-0 top-[18px] h-0.5 bg-gray-200">
//           <div
//             className="h-full bg-blue-700 transition-all duration-300"
//             style={{
//               width: normalizedStatus === "delivered"
//                 ? "100%"
//                 : `${10 + activeIndex * 20}%`,
//             }}
//           />
//         </div>



//         {/* Progress stages */}
//         <div className="grid grid-cols-5">
//           {stages.map((stage, index) => {
//             const isCompleted = index < activeIndex;
//             const isActive = index === activeIndex;
//             const isReached = index <= activeIndex;


//             return (
//               <div
//                 key={stage}
//                 className="relative flex flex-col items-center"
//               >
//                 <div
//                   className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 bg-white transition ${isReached
//                     ? "border-blue-700"
//                     : "border-gray-300"
//                     }`}
//                 >
//                   {isReached ? (
//                     <CircleCheckBig
//                       size={17}
//                       className="text-blue-700"
//                       strokeWidth={2}
//                     />
//                   ) : (
//                     <Circle
//                       size={17}
//                       className="text-gray-400"
//                       strokeWidth={2}
//                     />
//                   )}
//                 </div>


//                 <span
//                   className={`mt-3 whitespace-nowrap text-xs font-medium ${isReached
//                     ? "text-blue-700"
//                     : "text-gray-400"
//                     }`}
//                 >
//                   {stage}
//                 </span>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default OrderProgress;

import { CircleCheckBig, Circle } from "lucide-react";

const stages = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
];

function OrderProgress({ status }) {
  const normalizedStatus = status?.toLowerCase().trim();

  if (
    ["cancelled", "canceled", "returned"].includes(normalizedStatus)
  ) {
    return null;
  }

  const currentStage = stages.findIndex(
    (stage) => stage.toLowerCase() === normalizedStatus
  );

  const activeIndex = currentStage === -1 ? 0 : currentStage;

  const progressWidth = `${(activeIndex / (stages.length - 1)) * 100}%`;

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <h3 className="mb-8 text-lg font-bold text-gray-900 dark:text-white">
        Order Progress
      </h3>

      <div className="relative">

        {/* Continuous progress line */}
        <div className="absolute left-0 right-0 top-[18px] h-0.5 bg-gray-200 dark:bg-slate-700">
          <div
            className="h-full bg-blue-700 transition-all duration-300 dark:bg-blue-500"
            style={{
              width: normalizedStatus === "delivered"
                ? "100%"
                : `${10 + activeIndex * 20}%`,
            }}
          />
        </div>

        {/* Progress stages */}
        <div className="grid grid-cols-5">
          {stages.map((stage, index) => {
            const isCompleted = index < activeIndex;
            const isActive = index === activeIndex;
            const isReached = index <= activeIndex;

            return (
              <div
                key={stage}
                className="relative flex flex-col items-center"
              >
                <div
                  className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 bg-white transition dark:bg-slate-900 ${
                    isReached
                      ? "border-blue-700 dark:border-blue-500"
                      : "border-gray-300 dark:border-slate-600"
                  }`}
                >
                  {isReached ? (
                    <CircleCheckBig
                      size={17}
                      className="text-blue-700 dark:text-blue-400"
                      strokeWidth={2}
                    />
                  ) : (
                    <Circle
                      size={17}
                      className="text-gray-400 dark:text-slate-500"
                      strokeWidth={2}
                    />
                  )}
                </div>

                <span
                  className={`mt-3 whitespace-nowrap text-xs font-medium ${
                    isReached
                      ? "text-blue-700 dark:text-blue-400"
                      : "text-gray-400 dark:text-slate-500"
                  }`}
                >
                  {stage}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OrderProgress;


