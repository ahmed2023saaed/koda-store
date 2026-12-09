import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Lock, Mail, User } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuthStore } from '../../../store'
import { ROUTES } from '../../../config/routes'
import AuthLayout from '../components/AuthLayout'
import AuthInput from '../components/AuthInput'
import SubmitButton from '../components/SubmitButton'

export default function Register() {
  const register = useAuthStore((s) => s.register)
  const loading = useAuthStore((s) => s.loading)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const navigate = useNavigate()

  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')

  if (isAuthenticated) return <Navigate to={ROUTES.HOME} replace />

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await register(form)
      toast.success('Verification code sent to your email')
      navigate(ROUTES.VERIFY_OTP, { state: { email: form.email } })
    } catch (err) {
      setError(err?.message || 'Registration failed')
    }
  }

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Join us and start shopping"
      footer={
        <>
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="font-medium text-brand-600 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3">
        <AuthInput
          id="username"
          label="Username"
          icon={User}
          autoComplete="username"
          required
          value={form.username}
          onChange={handleChange}
          placeholder="johndoe"
        />
        <AuthInput
          id="email"
          label="Email"
          icon={Mail}
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
        />
        <AuthInput
          id="password"
          label="Password"
          icon={Lock}
          type="password"
          autoComplete="new-password"
          required
          value={form.password}
          onChange={handleChange}
          placeholder="••••••••"
        />

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <SubmitButton loading={loading} loadingText="Creating account...">
          Create Account
        </SubmitButton>
      </form>
    </AuthLayout>
  )
}