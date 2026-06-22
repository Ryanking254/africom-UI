import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const SLIDES = [
  {
    topic: 'Direct Carrier Billing',
    description: 'Let users pay directly through their mobile network — no bank card needed. Integrated across 15+ African operators with a single API call.',
    src: '/images/hero-monetize.jpg',
  },
  {
    topic: 'Mobile Payments & Fintech',
    description: 'Integrate mobile money, airtime recharge, and payment gateways across African markets with a unified SDK.',
    src: '/images/mobilepayments-fintech.jpg',
  },
  {
    topic: 'Digital Advertisements',
    description: 'Carrier-grade ad delivery across mobile and web with advanced demographic targeting and real-time analytics.',
    src: '/images/adshero.jpeg',
  },
  {
    topic: 'Bookmaking & Lottery',
    description: 'End-to-end gaming, lottery and sports betting platforms — fully compliant, carrier-integrated and scalable to millions.',
    src: '/images/betting-hero.jpeg',
  },
  {
    topic: 'Marketing & Branding',
    description: 'Full-service brand strategy, creative production and digital marketing to grow your audience across Africa.',
    src: '/images/branding-hero.jpg',
  },
]

export default function Hero() {
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 4000)
    return () => clearInterval(t)
  }, [])

  const current = SLIDES[slide]

  return (
    <section id="home" className="relative min-h-screen flex overflow-hidden bg-white">

      {/* Subtle dot grid left side only */}
      <div className="absolute inset-y-0 left-0 w-1/2 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #1B8FE7 1px, transparent 1px)', backgroundSize: '28px 28px' }}/>

      {/* ── LEFT: Hero text ── */}
      <div className="relative z-10 flex flex-col justify-center px-8 lg:px-16 xl:px-24 pt-28 pb-20 w-full lg:w-[48%] bg-white">

        <motion.div
          initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.5, delay:1.3 }}
          className="section-label mb-5">
          <span>—</span><span>BEST AGENCY IN AFRICA</span><span>—</span>
        </motion.div>

        <motion.h1
          initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.6, delay:1.4 }}
          className="font-display font-extrabold text-4xl lg:text-5xl xl:text-[3.4rem] leading-[1.15] text-blueDark mb-6">
          Your Go-To Partner for{' '}
          <span style={{ color:'#1B8FE7' }}>Mobile Value Added Services</span>{' '}
          and Web Integrations
        </motion.h1>

        <motion.p
          initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.6, delay:1.5 }}
          className="text-gray-500 text-lg leading-relaxed max-w-lg mb-10">
          Smart, scalable and secure mobile solutions that drive business growth
          and transform the way Africa connects.
        </motion.p>

        <motion.div
          initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.6, delay:1.6 }}>
          <motion.a href="#contact"
            whileHover={{ scale:1.05, y:-3 }} whileTap={{ scale:0.97 }}
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-white font-semibold text-base shadow-lg"
            style={{ background:'linear-gradient(135deg, #1B8FE7, #0057C8)' }}>
            Talk to Us
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </motion.a>
        </motion.div>
      </div>

      {/* ── RIGHT: Slideshow box — no blue tint ── */}
      <motion.div
        initial={{ opacity:0 }} animate={{ opacity:1 }}
        transition={{ duration:1, delay:1.4 }}
        className="hidden lg:flex absolute top-0 right-0 bottom-0"
        style={{ left:'48%' }}
      >
        {/* White topic panel */}
        <div className="relative z-10 flex flex-col justify-center px-8 py-12 w-[40%] bg-white"
          style={{ borderRight:'1px solid rgba(0,0,0,0.06)' }}>

          {/* Dot indicators */}
          <div className="flex gap-2 mb-8">
            {SLIDES.map((_,i) => (
              <button key={i} onClick={() => setSlide(i)}
                className="rounded-full transition-all duration-500"
                style={{
                  width:  i===slide ? 24 : 6,
                  height: 6,
                  background: i===slide ? '#1B8FE7' : '#d1d5db'
                }}/>
            ))}
          </div>

          {/* Topic + Description */}
          <AnimatePresence mode="wait">
            <motion.div key={slide}
              initial={{ opacity:0, y:16 }}
              animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-16 }}
              transition={{ duration:0.45, ease:'easeInOut' }}>

              <span className="inline-block text-xs font-bold tracking-widest text-blue1 uppercase mb-3">
                FEATURED SERVICE
              </span>
              <h3 className="font-display font-extrabold text-xl lg:text-2xl text-blueDark leading-snug mb-4">
                {current.topic}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {current.description}
              </p>

              <motion.a href="#solutions"
                whileHover={{ x:4 }}
                className="inline-flex items-center gap-2 mt-6 font-semibold text-sm"
                style={{ color:'#1B8FE7' }}>
                Learn more
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </motion.a>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Smooth white → image transition */}
        <div className="absolute top-0 bottom-0 z-20 pointer-events-none"
          style={{
            left: '40%',
            width: 80,
            background: 'linear-gradient(to right, #ffffff 0%, rgba(255,255,255,0.9) 25%, rgba(255,255,255,0.3) 65%, rgba(255,255,255,0) 100%)',
          }}
        />

        {/* Image panel — TRUE colors, no blue tint */}
        <div className="flex-1 relative overflow-hidden bg-gray-100">
          <AnimatePresence mode="wait">
            <motion.img
              key={slide}
              src={current.src}
              alt={current.topic}
              initial={{ opacity:0, scale:1.06 }}
              animate={{ opacity:1, scale:1 }}
              exit={{ opacity:0, scale:0.97 }}
              transition={{ duration:0.85, ease:'easeInOut' }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Very subtle bottom gradient for readability only — no color tint */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background:'linear-gradient(to top, rgba(0,0,0,0.25) 0%, transparent 40%)' }}/>
        </div>
      </motion.div>

    </section>
  )
}
