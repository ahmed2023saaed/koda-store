import { Zap } from 'lucide-react'

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="flex justify-center px-4 py-6 sm:py-8">
      <div className="w-full max-w-md">
        <div className="mb-5 text-center">
          <div className="mb-2 inline-flex items-center gap-2 text-brand-600">
            <Zap className="h-7 w-7" />
            <span className="text-2xl font-bold">Koda Store</span>
          </div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700 sm:p-6">
          {children}
          {footer && (
            <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">{footer}</p>
          )}
        </div>
      </div>
    </div>
  )
}