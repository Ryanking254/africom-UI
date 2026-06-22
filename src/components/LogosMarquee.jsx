import { motion } from 'framer-motion'

// Placeholder logos — replace text with actual <img> tags when you have the logo files
const LOGOS = [
  { name: 'Safaricom',    src: '/images/safaricom.svg' },
  { name: 'MTN',          src: '/images/mtn-trim.png' },
  { name: 'Airtel',       src: '/images/airtel.png' },
  { name: 'Watu',         src: '/images/watu-trim.png' },
  { name: 'Nairobi Hospital',        src: '/images/nairobi-hospital-trim.png' },
  { name: 'Aga Khan',      src: '/images/aga-khan.png' },
  { name: 'Huawei',       src: '/images/huawei-trim.png' },
  { name: 'Vodacom',      src: '/images/vodacom.png' },
]

export default function LogosMarquee() {
  // Double the logos so the marquee loops seamlessly
  const doubled = [...LOGOS, ...LOGOS, ...LOGOS]

  return (
    <section className="py-14 overflow-hidden" style={{ background: '#F5F0E8' }}>
      <div className="wrap mb-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-xs font-bold tracking-widest text-gray-400 uppercase mb-8"
        >
          Trusted by Africa's Leading Companies
        </motion.p>
      </div>

      {/* Marquee track — moves right to left */}
      <div className="relative flex">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #F5F0E8, transparent)' }} />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #F5F0E8, transparent)' }} />

        <motion.div
          animate={{ x: ['0%', '-33.33%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="flex gap-8 flex-nowrap"
        >
          {doubled.map((logo, i) => (
            <div key={i}
              className="flex-shrink-0 h-14 px-8 rounded-2xl border-2 border-gray-200 bg-white flex items-center justify-center min-w-[140px] hover:border-blue1 transition-colors duration-200 group"
            >
              {/* Replace this span with <img src={logo.src} /> when you have logo files */}
             <img 
  src={logo.src} 
  alt={logo.name}
  className="h-8 w-auto object-contain  transition-all duration-300"
/>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
