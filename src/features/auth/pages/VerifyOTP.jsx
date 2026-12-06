import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { KeyRound } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuthStore } from '../../../store'
import { ROUTES } from '../../../config/routes'
import AuthLayout from '../components/AuthLayout'
import AuthInput from '../components/AuthInput'
import SubmitButton from '../components/SubmitButton'

export default function VerifyOTP() {
  const verifyOTP = useAuthStore((s) => s.verifyOTP)
  const loading = useAuthStore((s) => s.loading)
  const navigate = useNavigate()
  const location = useLocation()

  const email = location.state?.email
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')

  if (!email) return <Navigate to={ROUTES.REGISTER} replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await verifyOTP({ email, otp })
      toast.success('Account verified, please sign in')
      navigate(ROUTES.LOGIN, { replace: true })
    } catch (err) {
      setError(err?.message || 'Invalid or expired code')
    }
  }

  return (
    <AuthLayout
      title="Verify your email"
      subtitle={`Enter the 6-digit code we sent to ${email}`}
      footer={
        <Link to={ROUTES.REGISTER} className="font-medium text-brand-600 hover:underline">
          Back to sign up
        </Link>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3">
        <AuthInput
          id="otp"
          label="Verification code"
          icon={KeyRound}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          required
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
          placeholder="123456"
        />

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <SubmitButton loading={loading} loadingText="Verifying...">
          Verify
        </SubmitButton>
      </form>
    </AuthLayout>
  )
}
