import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const VAS_PRODUCTS = [
  {
    id: 'dcb',
    title: 'Direct Carrier Billing',
    description: 'Operator-linked charging for subscriptions, content, and mobile service monetization. Enable seamless payments without credit cards across Africa.',
    image: '/images/hero-monetize.jpg',
    thumbnails: [
      { label: 'CRBT / VRBT',       image: '/images/crbtvrbt.jpg' },
      { label: 'Top-up Solutions',   image: '/images/topupsolutions.jpeg' },
      { label: 'Sports Betting and Lotteries',          image: '/images/betting-hero.jpeg'     },
    ]
  },
  {
    id: 'crbt',
    title: 'CRBT / VRBT',
    description: 'Caller Ring Back Tones and Video Ring Back Tones — let subscribers personalize their call experience while operators monetize the network.',
    image: '/images/crbtvrbt.jpg',
    thumbnails: [
      { label: 'Direct Carrier Billing', image: '/images/hero-monetize.jpg' },
      { label: 'Top-up Solutions',        image: '/images/topupsolutions.jpeg'  },
      { label: 'Sports Betting and Lotteries',          image: '/images/betting-hero.jpeg'      },
    ]
  },
  {
    id: 'topup',
    title: 'Top-up Solutions',
    description: 'Seamless airtime and data top-up across multiple African operators. Empower agents, retailers and digital channels with real-time recharge.',
    image: '/images/topupsolutions.jpeg',
    thumbnails: [
      { label: 'Direct Carrier Billing', image: '/images/hero-monetize.jpg' },
      { label: 'CRBT / VRBT',            image: '/images/crbtvrbt.jpg'  },
      { label: 'Sports Betting and Lotteries',              image: '/images/betting-hero.jpeg'      },
    ]
  },
  
  {
    id: 'sports',
    title: 'Sports Betting and Lotteries',
    description: 'Carrier-integrated sports betting middleware — real-time odds, multi-operator settlement and compliance management built for African markets.',
    image: '/images/betting-hero.jpeg',
    thumbnails: [
      { label: 'Direct Carrier Billing', image: '/images/hero-monetize.jpg' },
      { label: 'Top-Up Solutions',       image: '/images/topupsolutions.jpeg'      },
      { label: 'CRBT / VRBT',            image: '/images/crbtvrbt.jpg'  },
    ]
  },
]

export default function VASSection() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(c => (c - 1 + VAS_PRODUCTS.length) % VAS_PRODUCTS.length)
  const next = () => setCurrent(c => (c + 1) % VAS_PRODUCTS.length)

  const product = VAS_PRODUCTS[current]

  return (
    <section id="testimonials" className="py-20" style={{ background: '#F5F0E8' }}>
      <div className="wrap">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-blueDark">
            Value Added Services
          </h2>
        </motion.div>

        {/* Main product showcase */}
        <div className="relative bg-white rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left: big image */}
            <div className="relative h-64 lg:h-96 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current}
                  src={product.image}
                  alt={product.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Right: title + description + thumbnails */}
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <AnimatePresence mode="wait">
                <motion.div key={current}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}>
                  <h3 className="font-display font-bold text-2xl lg:text-3xl text-blueDark mb-4">
                    {product.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {product.description}
                  </p>
                  <a href="#contact" className="inline-flex items-center gap-2 text-blue1 font-semibold text-sm hover:gap-3 transition-all">
                    View Product
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                    </svg>
                  </a>
                </motion.div>
              </AnimatePresence>

              {/* Thumbnails row */}
              <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-gray-100">
                {product.thumbnails.map((thumb, i) => (
                  <div key={i}
                    onClick={() => {
                      const idx = VAS_PRODUCTS.findIndex(p => p.title === thumb.label)
                      if (idx !== -1) setCurrent(idx)
                    }}
                    className="cursor-pointer group">
                    <div className="h-16 rounded-xl overflow-hidden mb-2 ring-2 ring-transparent group-hover:ring-blue1 transition-all">
                      <img src={thumb.image} alt={thumb.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                    </div>
                    <p className="text-xs text-gray-500 font-medium group-hover:text-blue1 transition-colors leading-tight">
                      {thumb.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Prev / Next arrows */}
          <button onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-blue1 hover:text-white transition-all z-10">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <button onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-blue1 hover:text-white transition-all z-10">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
