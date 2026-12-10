'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'
import LoginPopup from './LoginPopup'

function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [loanOpen, setLoanOpen] = useState(false)
  const [insuranceOpen, setInsuranceOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)
  const [mobileLoanOpen, setMobileLoanOpen] = useState(false)
  const [mobileInsuranceOpen, setMobileInsuranceOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const productsMenuRef = useRef(null)
  const userMenuRef = useRef(null)
  const solidNav = scrolled || pathname !== '/'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!productsOpen) return

    const handlePointerDown = (event) => {
      if (!productsMenuRef.current?.contains(event.target)) {
        setProductsOpen(false)
        setLoanOpen(false)
        setInsuranceOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setProductsOpen(false)
        setLoanOpen(false)
        setInsuranceOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [productsOpen])

  useEffect(() => {
    if (!mobileMenuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        setMobileProductsOpen(false)
        setMobileLoanOpen(false)
        setMobileInsuranceOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  useEffect(() => {
    let active = true
    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.authenticated && data?.user) {
          setUser(data.user)
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!userMenuOpen) return

    const handlePointerDown = (event) => {
      if (!userMenuRef.current?.contains(event.target)) {
        setUserMenuOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setUserMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [userMenuOpen])

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } catch {
      // Clear client state even if request fails
    }
    setUser(null)
    setUserMenuOpen(false)
    closeMobileMenu()
    window.dispatchEvent(new Event('auth-change'))
  }

  const getFirstName = (nameValue, emailValue) => {
    const raw = (nameValue || emailValue || 'U').trim()
    return raw.split(/\s+/)[0] || raw
  }

  const getAvatarLetter = (nameValue, emailValue) => {
    return getFirstName(nameValue, emailValue).charAt(0).toUpperCase()
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
    setMobileProductsOpen(false)
    setMobileLoanOpen(false)
    setMobileInsuranceOpen(false)
  }

  return (
    <>
    <nav
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${solidNav ? 'bg-white shadow-md border-b border-slate-200' : 'bg-transparent'
        }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3 lg:gap-8">
          <Link
            href="/"
            className={`flex items-center rounded-xl p-2 shadow-sm ring-1 backdrop-blur-sm transition ${scrolled ? 'bg-white ring-slate-200' : 'bg-white/10 ring-white/20'
              }`}
          >
            <Image
              src="/logos.svg"
              alt="logo"
              width={190}
              height={100}
              className="h-10 w-auto max-w-[150px] object-contain sm:h-12 sm:max-w-[180px] lg:h-14 lg:max-w-none"
            />
          </Link>

          <div className="hidden items-center gap-4 lg:flex xl:gap-6">
            <div className="relative" ref={productsMenuRef}>
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-haspopup="true"
                onClick={() => {
                  setProductsOpen((open) => !open)
                  setLoanOpen(false)
                  setInsuranceOpen(false)
                }}
                className={`flex items-center gap-1 whitespace-nowrap text-sm font-medium transition xl:text-base ${solidNav ? 'text-slate-800 hover:text-blue-600' : 'text-white hover:text-blue-200'
                  }`}
              >
                Products
                <span aria-hidden="true">▾</span>
              </button>
              <div className={`absolute left-0 top-full z-10 mt-3 w-52 flex-col rounded-xl border border-slate-200 bg-white p-2 shadow-lg ${productsOpen ? 'flex' : 'hidden'}`}>
                <div className="group/loan relative">
                  <button
                    type="button"
                    aria-expanded={loanOpen}
                    aria-haspopup="true"
                    onClick={() => {
                      setLoanOpen((open) => !open)
                      setInsuranceOpen(false)
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                  >
                    Loan
                    <span aria-hidden="true">›</span>
                  </button>
                  <div className={`absolute left-full top-0 ml-2 w-44 flex-col rounded-xl border border-slate-200 bg-white p-2 shadow-lg ${loanOpen ? 'flex' : 'hidden'}`}>
                    <Link
                      href="/loan/personal-loan"
                      onClick={() => {
                        setProductsOpen(false)
                        setLoanOpen(false)
                      }}
                      className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                    >
                      Personal Loan
                    </Link>
                    <Link
                      href="https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9MyZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1SQ0gyRnNDeg%3D%3D"
                      onClick={() => {
                        setProductsOpen(false)
                        setLoanOpen(false)
                      }}
                      className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                    >
                      Home Loan
                    </Link>
                    <Link
                      href="https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9NSZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1vSFdPZW82cg%3D%3D"
                      onClick={() => {
                        setProductsOpen(false)
                        setLoanOpen(false)
                      }}
                      className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                    >
                      Gold Loan
                    </Link>
                    <Link
                      href="https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9MiZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT10cThla2g0Wg%3D%3D"
                      onClick={() => {
                        setProductsOpen(false)
                        setLoanOpen(false)
                      }}
                      className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                    >
                      Buisness Loan
                    </Link>
                    <Link
                      href="https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9NCZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1Pd1FyeE9jMA%3D%3D"
                      onClick={() => {
                        setProductsOpen(false)
                        setLoanOpen(false)
                      }}
                      className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                    >
                      Loan Against Property
                    </Link>
                  </div>
                </div>
                <Link
                  href="/product/credit-card"
                  onClick={() => {
                    setProductsOpen(false)
                    setLoanOpen(false)
                  }}
                  className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                >
                  Credit Card
                </Link>
                <Link
                  href="/product/demate"
                  onClick={() => {
                    setProductsOpen(false)
                    setLoanOpen(false)
                  }}
                  className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                >
                  Demate Account
                </Link>
                <div className="group/insurance relative">
                  <button
                    type="button"
                    aria-expanded={insuranceOpen}
                    aria-haspopup="true"
                    onClick={() => {
                      setInsuranceOpen((open) => !open)
                      setLoanOpen(false)
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                  >
                    Insurance
                    <span aria-hidden="true">›</span>
                  </button>
                  <div className={`absolute left-full top-0 ml-2 w-48 flex-col rounded-xl border border-slate-200 bg-white p-2 shadow-lg ${insuranceOpen ? 'flex' : 'hidden'}`}>
                    <Link
                      href="/insurance/vehicle"
                      onClick={() => {
                        setProductsOpen(false)
                        setLoanOpen(false)
                        setInsuranceOpen(false)
                      }}
                      className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                    >
                      Vehicle Insurance
                    </Link>
                    <Link
                      href="/insurance/life"
                      onClick={() => {
                        setProductsOpen(false)
                        setLoanOpen(false)
                        setInsuranceOpen(false)
                      }}
                      className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                    >
                      Life Insurance
                    </Link>
                    <Link
                      href="/insurance/health"
                      onClick={() => {
                        setProductsOpen(false)
                        setLoanOpen(false)
                        setInsuranceOpen(false)
                      }}
                      className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                    >
                      Health Insurance
                    </Link>
                  </div>
                </div>
                <Link
                  href="/product/investment"
                  onClick={() => {
                    setProductsOpen(false)
                    setLoanOpen(false)
                  }}
                  className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                >
                  Invesment
                </Link>
                <Link
                  href="/product/bank-account"
                  onClick={() => {
                    setProductsOpen(false)
                    setLoanOpen(false)
                  }}
                  className="rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
                >
                  Bank Account
                </Link>
              </div>
            </div>

            <Link
              href="/cibil-score"
              className={`whitespace-nowrap text-sm font-medium transition xl:text-base ${solidNav ? 'text-slate-800 hover:text-blue-600' : 'text-white hover:text-blue-200'
                }`}
            >
              Cibil Score
            </Link>
            <Link
              href="/emi-calculator"
              className={`whitespace-nowrap text-sm font-medium transition xl:text-base ${solidNav ? 'text-slate-800 hover:text-blue-600' : 'text-white hover:text-blue-200'
                }`}
            >
              EMI Calculator
            </Link>
            <Link
              href="/loan-eligibility-calculator"
              className={`whitespace-nowrap text-sm font-medium transition xl:text-base ${solidNav ? 'text-slate-800 hover:text-blue-600' : 'text-white hover:text-blue-200'
                }`}
            >
              Loan Eligibility Calculator
            </Link>
            <Link
              href="/interest-rate-calculator"
              className={`whitespace-nowrap text-sm font-medium transition xl:text-base ${solidNav ? 'text-slate-800 hover:text-blue-600' : 'text-white hover:text-blue-200'
                }`}
            >
              Interest Rate Calculator
            </Link>
          </div>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle solidNav={solidNav} />
          {user ? (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                aria-expanded={userMenuOpen}
                aria-haspopup="true"
                onClick={() => setUserMenuOpen((open) => !open)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-full border px-2.5 py-1.5 transition ${
                  solidNav
                    ? 'border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100'
                    : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  {getAvatarLetter(user.name, user.email)}
                </span>
                <span className="max-w-[140px] truncate text-sm font-semibold">
                  {user.name}
                </span>
                <span aria-hidden="true" className="pr-1 text-xs">
                  ▾
                </span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full z-20 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                  <div className="border-b border-slate-100 px-3 py-2">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {user.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-1 flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-slate-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className={`inline-flex cursor-pointer items-center rounded-full px-6 py-3 text-sm font-semibold shadow-lg transition ${solidNav
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-blue-500 text-white shadow-blue-900/30 hover:bg-blue-400'
                }`}
            >
              Login
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle solidNav={solidNav} />
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg transition ${solidNav ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
          >
            <span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
            <span className="flex w-6 flex-col gap-1.5" aria-hidden="true">
              <span className={`h-0.5 w-full rounded bg-current transition ${mobileMenuOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-full rounded bg-current transition ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-full rounded bg-current transition ${mobileMenuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full max-h-[calc(100vh-5rem)] w-full overflow-y-auto border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1">
          <button
            type="button"
            aria-expanded={mobileProductsOpen}
            onClick={() => {
              setMobileProductsOpen((open) => !open)
              setMobileLoanOpen(false)
              setMobileInsuranceOpen(false)
            }}
            className="flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-left font-medium text-slate-800 hover:bg-slate-100"
          >
            Products
            <span aria-hidden="true">{mobileProductsOpen ? '−' : '+'}</span>
          </button>
          {mobileProductsOpen && (
            <div className="flex flex-col border-l border-slate-200 pl-3">
              <button
                type="button"
                aria-expanded={mobileLoanOpen}
                onClick={() => setMobileLoanOpen((open) => !open)}
                className="flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-left text-slate-700 hover:bg-slate-100"
              >
                Loan
                <span aria-hidden="true">{mobileLoanOpen ? '−' : '+'}</span>
              </button>
              {mobileLoanOpen && (
                <div className="flex flex-col border-l border-slate-200 pl-3">
                  <Link href="/loan/personal-loan" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Personal Loan</Link>
                  <Link href="https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9MyZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1SQ0gyRnNDeg%3D%3D" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Home Loan</Link>
                  <Link href="https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9NSZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1vSFdPZW82cg%3D%3D" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Gold Loan</Link>
                  <Link href="https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9MiZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT10cThla2g0Wg%3D%3D" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Buisness Loan</Link>
                  <Link href="https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9NCZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1Pd1FyeE9jMA%3D%3D" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Loan Against Property</Link>
                </div>
              )}
              <Link href="/product/credit-card" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Credit Card</Link>
              <Link href="/product/demate" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Demate Account</Link>
              <button
                type="button"
                aria-expanded={mobileInsuranceOpen}
                onClick={() => setMobileInsuranceOpen((open) => !open)}
                className="flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-left text-slate-700 hover:bg-slate-100"
              >
                Insurance
                <span aria-hidden="true">{mobileInsuranceOpen ? '−' : '+'}</span>
              </button>
              {mobileInsuranceOpen && (
                <div className="flex flex-col border-l border-slate-200 pl-3">
                  <Link href="/insurance/vehicle" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Vehicle Insurance</Link>
                  <Link href="/insurance/life" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Life Insurance</Link>
                  <Link href="/insurance/health" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Health Insurance</Link>
                </div>
              )}
              <Link href="/product/investment" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Invesment</Link>
              <Link href="/product/bank-account" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">Bank Account</Link>
            </div>
          )}
          <Link href="/cibil-score" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 font-medium text-slate-800 hover:bg-slate-100">Cibil Score</Link>
          <Link href="/emi-calculator" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 font-medium text-slate-800 hover:bg-slate-100">EMI Calculator</Link>
          <Link href="/loan-eligibility-calculator" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 font-medium text-slate-800 hover:bg-slate-100">Loan Eligibility Calculator</Link>
          <Link href="/interest-rate-calculator" onClick={closeMobileMenu} className="min-h-11 rounded-lg px-3 py-2 font-medium text-slate-800 hover:bg-slate-100">Interest Rate Calculator</Link>
          {user ? (
            <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  {getAvatarLetter(user.name, user.email)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {user.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="mt-3 flex min-h-10 w-full cursor-pointer items-center justify-center rounded-full border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-slate-100"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                closeMobileMenu()
                setLoginOpen(true)
              }}
              className="mt-2 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
    <LoginPopup
      isOpen={loginOpen}
      onClose={() => setLoginOpen(false)}
      onLoginSuccess={(loggedInUser) => {
        setUser(loggedInUser)
        window.dispatchEvent(new Event('auth-change'))
      }}
    />
    </>
  )
}

export default Navbar
