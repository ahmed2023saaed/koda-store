export default function AuthInput({ id, label, icon: Icon, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        )}
        <input
          id={id}
          name={id}
          {...props}
          className={`w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500 focus:bg-white ${Icon ? 'pl-11' : 'pl-4'
            }`}

        />
      </div>
    </div>
  )
}