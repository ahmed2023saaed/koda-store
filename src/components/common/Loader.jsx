
function Loader() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-700"
        role="status"
        aria-label="Loading"
      />
    </div>
  )
}

export default Loader
