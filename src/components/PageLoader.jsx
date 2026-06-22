import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function PageLoader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #1B8FE7 0%, #0057C8 60%, #003A99 100%)' }}
          exit={{ clipPath: 'inset(0 0 70% 0)', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          {/* Animated logo */}
          <div className="text-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <img src="/images/logo.svg" alt="Africom logo" className="w-10 h-10" />
              </div>
              <span className="font-display font-extrabold text-4xl text-white tracking-tight">Africom Media</span>
            </motion.div>

            {/* Loading bar */}
            <motion.div className="w-48 h-1 bg-white/20 rounded-full mx-auto overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
                className="h-full bg-white rounded-full"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-white/60 text-sm mt-3 font-medium"
            >
              Your one stop for Value Added Services and Web Intergrations
            </motion.p>
          </div>

          {/* Corner decorative circles */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-20 -left-20 w-64 h-64 rounded-full border-2 border-white/20"
          />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.15, 0.05] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }}
            className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full border-2 border-white/20"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
