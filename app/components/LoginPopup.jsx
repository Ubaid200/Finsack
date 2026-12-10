'use client'

import { useEffect, useState } from 'react'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginPopup({ isOpen, onClose, onLoginSuccess }) {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const [sending, setSending] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [signingUp, setSigningUp] = useState(false)
  const [needsSignup, setNeedsSignup] = useState(false)
  const [infoMessage, setInfoMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleClose = () => {
    setError('')
    setInfoMessage('')
    onClose()
  }

  const requestOtp = async (trimmedEmail) => {
    setError('')
    setInfoMessage('')
    setNeedsSignup(false)
    setSending(true)
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email: trimmedEmail }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data?.error || 'Unable to send OTP right now.')
        if (data?.needsSignup) {
          setNeedsSignup(true)
        }
        return
      }

      setOtpSent(true)
    } catch {
      setError('Network error while sending OTP. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const handleSendOtp = async (event) => {
    event.preventDefault()
    const trimmedEmail = email.trim()

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    await requestOtp(trimmedEmail)
  }

  const handleVerifyOtp = async (event) => {
    event.preventDefault()
    const trimmedOtp = otp.trim()

    if (!/^[0-9]{6}$/.test(trimmedOtp)) {
      setError('Please enter the 6-digit OTP sent to your email.')
      return
    }

    setError('')
    setVerifying(true)
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          otp: trimmedOtp,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data?.error || 'Invalid OTP. Please try again.')
        return
      }

      const loggedInUser = data?.user || {
        email: email.trim(),
        name: email.trim().split('@')[0],
      }
      onLoginSuccess?.(loggedInUser)
      handleReset()
      onClose()
    } catch {
      setError('Network error while verifying OTP. Please try again.')
    } finally {
      setVerifying(false)
    }
  }

  const handleSignup = async (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName) {
      setError('Please enter your full name.')
      return
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setSigningUp(true)
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name: trimmedName, email: trimmedEmail }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data?.error || 'Unable to sign up right now.')
        return
      }

      setMode('login')
      setNeedsSignup(false)
      setInfoMessage('Account created! Click Send OTP to log in.')
    } catch {
      setError('Network error while creating account. Please try again.')
    } finally {
      setSigningUp(false)
    }
  }

  const handleReset = () => {
    setMode('login')
    setName('')
    setEmail('')
    setOtp('')
    setOtpSent(false)
    setLoggedIn(false)
    setSending(false)
    setVerifying(false)
    setSigningUp(false)
    setNeedsSignup(false)
    setInfoMessage('')
    setError('')
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-popup-title"
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close login popup"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-2xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          ×
        </button>

        <h2
          id="login-popup-title"
          className="pr-8 text-2xl font-bold tracking-tight text-slate-900"
        >
          {mode === 'signup' ? 'Sign Up' : 'Login'}
        </h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          {loggedIn
            ? 'You have logged in successfully.'
            : mode === 'signup'
              ? 'Create your account to log in with email OTP.'
              : otpSent
                ? `Enter the 6-digit OTP sent to ${email.trim()}.`
                : 'Enter your registered email address to receive an OTP.'}
        </p>

        {loggedIn ? (
          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5 text-center">
            <p className="font-semibold text-slate-900">
              Welcome, {email.trim()}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  handleReset()
                  handleClose()
                }}
                className="rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Done
              </button>
            </div>
          </div>
        ) : mode === 'signup' ? (
          <form onSubmit={handleSignup} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="signup-name"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                required
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  if (error) setError('')
                }}
                placeholder="Your full name"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                Email Address
              </label>
              <input
                id="signup-email"
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (error) setError('')
                }}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={signingUp}
              className="w-full cursor-pointer rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {signingUp ? 'Creating Account...' : 'Create Account'}
            </button>

            <p className="text-center text-xs text-slate-600">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('login')
                  setError('')
                  setNeedsSignup(false)
                }}
                className="cursor-pointer font-semibold text-blue-600 hover:underline"
              >
                Login
              </button>
            </p>
          </form>
        ) : !otpSent ? (
          <form onSubmit={handleSendOtp} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (error) setError('')
                  if (needsSignup) setNeedsSignup(false)
                  if (infoMessage) setInfoMessage('')
                }}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {infoMessage && (
              <p className="text-sm font-medium text-emerald-700">
                {infoMessage}
              </p>
            )}

            {error && (
              <div role="alert" className="space-y-2 text-sm font-medium text-red-600">
                <p>{error}</p>
                {needsSignup && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup')
                      setError('')
                      setNeedsSignup(false)
                    }}
                    className="cursor-pointer font-semibold text-blue-600 underline hover:text-blue-700"
                  >
                    Sign Up Now
                  </button>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="w-full cursor-pointer rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {sending ? 'Sending OTP...' : 'Send OTP'}
            </button>

            <p className="text-center text-xs text-slate-600">
              New user?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signup')
                  setError('')
                  setNeedsSignup(false)
                  setInfoMessage('')
                }}
                className="cursor-pointer font-semibold text-blue-600 hover:underline"
              >
                Sign Up
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-otp"
                className="mb-1.5 block text-sm font-medium text-slate-800"
              >
                Enter OTP
              </label>
              <input
                id="login-otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={otp}
                onChange={(event) => {
                  setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))
                  if (error) setError('')
                }}
                placeholder="Enter 6-digit OTP"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={verifying}
              className="w-full cursor-pointer rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {verifying ? 'Verifying...' : 'Verify OTP'}
            </button>

            <div className="flex gap-3">
              <button
                type="button"
                disabled={sending}
                onClick={() => requestOtp(email.trim())}
                className="w-1/2 cursor-pointer rounded-full border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Resend OTP'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOtpSent(false)
                  setOtp('')
                  setError('')
                }}
                className="w-1/2 cursor-pointer rounded-full border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Change Email
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
