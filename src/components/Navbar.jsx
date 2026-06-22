import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV = [
  {
    label: 'VAS',
    href: '#vas',
    dropdown: [
      'Direct Carrier Billing',
      'Caller RingBack Tones',
      'Video Ringback Tones',
      'Top Up Solutions',
    ]
  },
  {
    label: 'Fintech',
    href: '#fintech',
    dropdown: [
      'Risk Analytics',
      'Device Financing',
      'Mobile Payments',
      'Digital Lending',
      'Microfinance',
    ]
  },
  {
    label: 'Marketing',
    href: '#marketing',
    dropdown: [
      'Demand Side Platform',
      'Supply Side Platform',
      'Affiliate Marketing',
      'Merchandise',
      'Signages',
    ]
  },
  { label: 'About', href: '#about', dropdown: [] },
]

export default function Navbar() {
  const [open, setOpen]         = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDD, setActiveDD] = useState(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 1.2 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-md bg-white/95 backdrop-blur-md' : ''
      }`}
      style={{ background: scrolled ? undefined : '#F5F0E8' }}
    >
      <div className="wrap flex items-center justify-between h-16 lg:h-20">

        {/* Logo — SVG icon + Africom Media text */}
        <a href="#home" className="flex items-center gap-2.5">
          <img src="/images/logo.svg" alt="Africom logo" className="w-10 h-10" />
          <span className="font-display font-bold text-xl text-blueDark">Africom Media</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <div key={item.label} className="relative"
              onMouseEnter={() => item.dropdown.length && setActiveDD(item.label)}
              onMouseLeave={() => setActiveDD(null)}>
              <a href={item.href}
                className="text-sm font-semibold text-blueDark hover:text-blue1 transition-colors flex items-center gap-1">
                {item.label}
                {item.dropdown.length > 0 && (
                  <svg className="w-3 h-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7"/>
                  </svg>
                )}
              </a>

              <AnimatePresence>
                {activeDD === item.label && item.dropdown.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden min-w-[200px] z-50"
                  >
                    {item.dropdown.map((sub) => (
                      <a key={sub} href="#"
                        className="block px-5 py-3 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue1 transition-colors font-medium border-b border-gray-50 last:border-0">
                        {sub}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Talk to Us */}
        <div className="hidden lg:flex items-center gap-3">
          <motion.a href="#contact"
            whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}
            className="btn-quote">
            Talk to Us ↗
          </motion.a>
          <button className="btn-menu" onClick={() => setOpen(!open)}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="lg:hidden btn-menu">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}/>
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-gray-200 bg-white">
            <div className="wrap py-4 flex flex-col gap-2">
              {NAV.map(item => (
                <div key={item.label}>
                  <a href={item.href} className="block text-sm font-semibold text-blueDark hover:text-blue1 py-2">{item.label}</a>
                  {item.dropdown.map(sub => (
                    <a key={sub} href="#" className="block pl-4 text-sm text-gray-500 hover:text-blue1 py-1.5">{sub}</a>
                  ))}
                </div>
              ))}
              <a href="#contact" className="btn-quote text-center mt-3">Talk to Us ↗</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
