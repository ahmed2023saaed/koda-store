
// function Loader() {
//   return (
//     <div className="flex min-h-[60vh] w-full items-center justify-center">
//       <div
//         className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-700"
//         role="status"
//         aria-label="Loading"
//       />
//     </div>
//   )
// }

// export default Loader

function Loader() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center bg-white dark:bg-slate-950">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-brand-600 dark:border-slate-700 dark:border-t-brand-600"
        role="status"
        aria-label="Loading"
      />
    </div>
  )
}

export default Loader

