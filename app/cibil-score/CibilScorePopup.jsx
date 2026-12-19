'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import CibilEligibilitySection from '../components/CibilEligibilitySection'
import CibilScoreDashboard from './CibilScoreDashboard'

const INITIAL_FORM = {
  firstName: '',
  middleName: '',
  lastName: '',
  gender: '',
  pan: '',
  mobileNo: '',
  dob: '',
  email: '',
  pinCode: '',
  city: '',
  state: '',
}

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/
const MOBILE_REGEX = /^[6-9][0-9]{9}$/
const PIN_REGEX = /^[1-9][0-9]{5}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function CibilScorePopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [pinLoading, setPinLoading] = useState(false)
  const [pinLookupError, setPinLookupError] = useState('')
  const [consentAccepted, setConsentAccepted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [otp, setOtp] = useState('')
  const [verifyingOtp, setVerifyingOtp] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)
  const [cibilResult, setCibilResult] = useState(null)
  const [registeredScore, setRegisteredScore] = useState(null)
  const [downloadingReport, setDownloadingReport] = useState(false)
  const [leadSession, setLeadSession] = useState({ leadId: null, accessToken: '' })

  useEffect(() => {
    let active = true

    const loadMyScore = async () => {
      try {
        const res = await fetch('/api/cibil-score/my-score')
        if (!res.ok) return
        const data = await res.json()
        if (!active) return

        if (data?.registered && data?.equifaxResponse?.data?.score !== undefined) {
          setRegisteredScore(data.equifaxResponse.data)
          setLeadSession({
            leadId: data.leadId || null,
            accessToken: data.accessToken || '',
          })
        } else {
          setRegisteredScore(null)
        }
      } catch {
        // Ignore network errors when checking saved score
      }
    }

    loadMyScore()
    window.addEventListener('auth-change', loadMyScore)
    return () => {
      active = false
      window.removeEventListener('auth-change', loadMyScore)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  useEffect(() => {
    const pin = formData.pinCode.trim()
    if (!PIN_REGEX.test(pin)) return

    const controller = new AbortController()
    const timer = setTimeout(async () => {
      setPinLoading(true)
      setPinLookupError('')
      try {
        const res = await fetch('/api/check-pincode', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ pincode: pin }),
          signal: controller.signal,
        })

        const data = await res.json()
        const entry =
          data?.status && Array.isArray(data?.list) ? data.list[0] : null

        if (entry && (entry.Region || entry.State)) {
          setFormData((prev) => ({
            ...prev,
            city: entry.Region || '',
            state: entry.State || '',
          }))
          setPinLookupError('')
        } else {
          setFormData((prev) => ({ ...prev, city: '', state: '' }))
          setPinLookupError('City & State not found for this PIN code.')
        }
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setFormData((prev) => ({ ...prev, city: '', state: '' }))
          setPinLookupError('Unable to fetch City & State right now.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setPinLoading(false)
        }
      }
    }, 150)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [formData.pinCode])

  const handleOpen = () => {
    setError('')
    setSubmitted(false)
    setIsOpen(true)
  }

  const handleClose = () => {
    setIsOpen(false)
    setError('')
  }

  const handleChange = (field) => (event) => {
    let value = event.target.value
    if (field === 'pan') {
      value = value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10)
    } else if (field === 'mobileNo') {
      value = value.replace(/\D/g, '').slice(0, 10)
    } else if (field === 'pinCode') {
      value = value.replace(/\D/g, '').slice(0, 6)
      setPinLookupError('')
      if (!PIN_REGEX.test(value)) {
        setPinLoading(false)
        setFormData((prev) => ({ ...prev, pinCode: value, city: '', state: '' }))
        if (error) setError('')
        return
      }
    }
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (error) setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const firstName = formData.firstName.trim()
    const lastName = formData.lastName.trim()
    const pan = formData.pan.trim().toUpperCase()
    const mobileNo = formData.mobileNo.trim()
    const email = formData.email.trim()
    const pinCode = formData.pinCode.trim()

    if (!firstName) {
      setError('Please enter your first name.')
      return
    }
    if (!lastName) {
      setError('Please enter your last name.')
      return
    }
    if (!formData.gender) {
      setError('Please select your gender.')
      return
    }
    if (!PAN_REGEX.test(pan)) {
      setError('Please enter a valid 10-character PAN (e.g. ABCDE1234F).')
      return
    }
    if (!MOBILE_REGEX.test(mobileNo)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    if (!formData.dob) {
      setError('Please select your date of birth.')
      return
    }
    if (!EMAIL_REGEX.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!PIN_REGEX.test(pinCode)) {
      setError('Please enter a valid 6-digit PIN code.')
      return
    }
    if (!formData.city || !formData.state) {
      setError('Please wait for City & State to load or enter a valid PIN code.')
      return
    }
    if (!consentAccepted) {
      setError('Please accept the consent checkbox before submitting.')
      return
    }

    setError('')
    setSubmitting(true)

    try {
      const res = await fetch('/api/cibil-score', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          consentAccepted,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data?.error || 'Unable to submit your details right now.')
        return
      }

      setLeadSession({
        leadId: data?.leadId || null,
        accessToken:
          data?.crmResponse?.refresh_token ||
          data?.crmResponse?.access_token ||
          '',
      })
      setOtp('')
      setOtpVerified(false)
      setSubmitted(true)
    } catch {
      setError('Network error while saving your details. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleVerifyOtp = async (event) => {
    event.preventDefault()
    const trimmedOtp = otp.trim()

    if (!/^[0-9]{4,6}$/.test(trimmedOtp)) {
      setError('Please enter a valid 4 to 6 digit OTP.')
      return
    }

    setError('')
    setVerifyingOtp(true)

    try {
      const res = await fetch('/api/cibil-score/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          mobile: formData.mobileNo.trim(),
          otp: trimmedOtp,
          accessToken: leadSession.accessToken,
          leadId: leadSession.leadId,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data?.error || 'Invalid OTP. Please try again.')
        return
      }

      const scoreData = data?.equifaxResponse?.data || null
      const numericScore = Number(scoreData?.score)
      if (Number.isFinite(numericScore) && numericScore >= 300) {
        setRegisteredScore(scoreData)
        setCibilResult(scoreData)
        setOtpVerified(false)
        setSubmitted(false)
        setOtp('')
        setIsOpen(false)
      } else {
        setCibilResult(scoreData)
        setOtpVerified(true)
      }
    } catch {
      setError('Network error while verifying OTP. Please try again.')
    } finally {
      setVerifyingOtp(false)
    }
  }

  const handleDownloadReport = async () => {
    if (!leadSession.leadId) {
      setError('Lead ID not found for report download.')
      return
    }

    setError('')
    setDownloadingReport(true)
    try {
      const res = await fetch('/api/cibil-score/download-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          leadId: leadSession.leadId,
          accessToken: leadSession.accessToken,
        }),
      })

      const contentType = res.headers.get('content-type') || ''
      if (contentType.includes('application/json')) {
        const data = await res.json().catch(() => ({}))
        if (!res.ok) {
          setError(data?.error || 'Unable to download Equifax report.')
          return
        }
        if (data?.downloadUrl) {
          window.open(data.downloadUrl, '_blank', 'noopener,noreferrer')
        }
        return
      }

      if (!res.ok) {
        setError('Unable to download Equifax report.')
        return
      }

      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `equifax-cibil-report-${leadSession.leadId}.pdf`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch {
      setError('Network error while downloading report. Please try again.')
    } finally {
      setDownloadingReport(false)
    }
  }

  const handleReset = () => {
    setFormData(INITIAL_FORM)
    setError('')
    setPinLookupError('')
    setPinLoading(false)
    setConsentAccepted(false)
    setOtp('')
    setVerifyingOtp(false)
    setOtpVerified(false)
    setCibilResult(null)
    setLeadSession({ leadId: null, accessToken: '' })
    setSubmitted(false)
  }

  return (
    <>
      {registeredScore ? (
        <div className="space-y-4">
          <CibilScoreDashboard
            result={registeredScore}
            leadId={leadSession.leadId}
            accessToken={leadSession.accessToken}
            onDownloadReport={handleDownloadReport}
            downloadingReport={downloadingReport}
          />
          {error && (
            <p role="alert" className="text-sm font-medium text-red-600">
              {error}
            </p>
          )}
          <CibilEligibilitySection scoreData={registeredScore} />
        </div>
      ) : (
        <>
          <header className="grid items-center gap-10 rounded-3xl border border-slate-200 bg-slate-50 p-6 md:grid-cols-2 md:p-10">
            <div className="text-center md:text-left">
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                Credit Health
              </p>
              <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                CIBIL Score
              </h1>
              <p className="mt-4 leading-7 text-slate-700">
                Check where your credit profile stands, understand CIBIL score
                ranges, and unlock better loan &amp; credit card approval odds.
              </p>
              <button
                type="button"
                onClick={handleOpen}
                className="mt-6 inline-flex cursor-pointer rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Check CIBIL Scores
              </button>
            </div>

            <div className="flex justify-center">
              <Image
                src="/cibil-score-banner.svg"
                alt="CIBIL Score gauge meter showing an excellent credit score"
                width={640}
                height={420}
                priority
                className="h-auto w-full max-w-md rounded-2xl object-contain"
              />
            </div>
          </header>
          <CibilEligibilitySection scoreData={null} />
        </>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cibil-popup-title"
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close CIBIL score form"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-2xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              ×
            </button>

            <h2
              id="cibil-popup-title"
              className="pr-10 text-2xl font-bold tracking-tight text-slate-900"
            >
              Check Your CIBIL Score
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Fill in your details below to check your credit score.
            </p>

            {otpVerified ? (
              <div className="mt-6 space-y-5">
                {Number(cibilResult?.score) >= 300 ? (
                  <CibilScoreDashboard
                    result={cibilResult}
                    leadId={leadSession.leadId}
                    accessToken={leadSession.accessToken}
                    onDownloadReport={handleDownloadReport}
                    downloadingReport={downloadingReport}
                    compact
                  />
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-blue-100 bg-blue-50 p-5 text-center [html.dark_&]:border-blue-900/60 [html.dark_&]:bg-blue-950/40">
                      <p className="text-lg font-bold text-slate-900 [html.dark_&]:text-white">
                        No CIBIL Score Found Yet
                      </p>
                      <p className="mt-1.5 text-sm leading-6 text-slate-700 [html.dark_&]:text-slate-300">
                        Thank you, {formData.firstName.trim()}{' '}
                        {formData.lastName.trim()}. Abhi aapke PAN par koi active CIBIL score history nahi mili hai.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-200 bg-linear-to-br from-emerald-50 via-white to-teal-50 p-6 text-center shadow-xs [html.dark_&]:border-emerald-800/60 [html.dark_&]:from-emerald-950/40 [html.dark_&]:via-slate-900 [html.dark_&]:to-slate-900">
                      <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800 [html.dark_&]:bg-emerald-950 [html.dark_&]:text-emerald-300">
                        Start Building Credit Today
                      </span>
                      <h3 className="mt-3 text-lg font-black text-slate-900 sm:text-xl [html.dark_&]:text-white">
                        Build Your CIBIL Score with Only ₹2,000 Deposit &amp; Get a Secured Credit Card
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 [html.dark_&]:text-slate-300">
                        Sirf ₹2,000 ki Fixed Deposit (FD) se instant FD-backed Secured Credit Card lein, time par bill pay karein, aur 3–6 mahine me apna CIBIL score generate karein.
                      </p>
                      <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <a
                          href="/product/credit-card#unsecured-credit-cards"
                          className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                        >
                          Apply for Secured Credit Card
                          <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Check Another Score
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex cursor-pointer rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : submitted ? (
              <form onSubmit={handleVerifyOtp} noValidate className="mt-6 space-y-4">
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700">
                  OTP sent to{' '}
                  <span className="font-semibold text-slate-900">
                    {formData.mobileNo}
                  </span>
                  . Enter the OTP below to verify.
                </div>

                <div>
                  <label
                    htmlFor="cibil-otp"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Enter OTP <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="cibil-otp"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={otp}
                    onChange={(event) => {
                      setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))
                      if (error) setError('')
                    }}
                    placeholder="Enter OTP"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Edit Details
                  </button>
                  <button
                    type="submit"
                    disabled={verifyingOtp}
                    className="cursor-pointer rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {verifyingOtp ? 'Verifying...' : 'Submit'}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="cibil-first-name"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      First Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cibil-first-name"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={handleChange('firstName')}
                      placeholder="First name"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cibil-middle-name"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      Middle Name
                    </label>
                    <input
                      id="cibil-middle-name"
                      type="text"
                      value={formData.middleName}
                      onChange={handleChange('middleName')}
                      placeholder="Middle name"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cibil-last-name"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      Last Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cibil-last-name"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={handleChange('lastName')}
                      placeholder="Last name"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cibil-gender"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      Gender <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="cibil-gender"
                      required
                      value={formData.gender}
                      onChange={handleChange('gender')}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cibil-pan"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      PAN <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cibil-pan"
                      type="text"
                      required
                      maxLength={10}
                      value={formData.pan}
                      onChange={handleChange('pan')}
                      placeholder="ABCDE1234F"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm uppercase text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cibil-mobile"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      Mobile No <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cibil-mobile"
                      type="tel"
                      inputMode="numeric"
                      required
                      maxLength={10}
                      value={formData.mobileNo}
                      onChange={handleChange('mobileNo')}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cibil-dob"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      Date of Birth <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cibil-dob"
                      type="date"
                      required
                      value={formData.dob}
                      onChange={handleChange('dob')}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cibil-email"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cibil-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange('email')}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cibil-pincode"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      Pin Code <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cibil-pincode"
                      type="text"
                      inputMode="numeric"
                      required
                      maxLength={6}
                      value={formData.pinCode}
                      onChange={handleChange('pinCode')}
                      placeholder="6-digit PIN code"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                    {pinLoading && (
                      <p className="mt-1 text-xs text-blue-600">
                        Fetching city &amp; state...
                      </p>
                    )}
                    {pinLookupError && (
                      <p className="mt-1 text-xs text-red-600">
                        {pinLookupError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cibil-city"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      City
                    </label>
                    <input
                      id="cibil-city"
                      type="text"
                      disabled
                      value={formData.city}
                      placeholder="Auto-filled from PIN code"
                      className="w-full rounded-lg border border-slate-300 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-700 outline-none disabled:cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cibil-state"
                      className="mb-1.5 block text-sm font-medium text-slate-800"
                    >
                      State
                    </label>
                    <input
                      id="cibil-state"
                      type="text"
                      disabled
                      value={formData.state}
                      placeholder="Auto-filled from PIN code"
                      className="w-full rounded-lg border border-slate-300 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-700 outline-none disabled:cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-2">
                  <input
                    id="cibil-consent"
                    type="checkbox"
                    checked={consentAccepted}
                    onChange={(event) => {
                      setConsentAccepted(event.target.checked)
                      if (error) setError('')
                    }}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label
                    htmlFor="cibil-consent"
                    className="cursor-pointer pl-1 text-xs leading-5 text-slate-700"
                  >
                    I agree and authorize FinSack to share my data with other
                    lenders and Andromeda company for checking my CIBIL score
                    and providing relevant financial offers.
                  </label>
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!consentAccepted || submitting}
                    aria-disabled={!consentAccepted || submitting}
                    className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                      consentAccepted && !submitting
                        ? 'cursor-pointer bg-blue-600 text-white hover:bg-blue-700'
                        : 'cursor-not-allowed bg-slate-300 text-slate-500 opacity-75'
                    }`}
                  >
                    {submitting ? 'Submitting...' : 'Submit'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default CibilScorePopup
