import { motion } from 'framer-motion'
import { SERVICES } from '../data/content'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } }
}
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

export default function Services() {
  return (
    <section id="solutions" className="py-20"
      style={{ background: 'linear-gradient(135deg, #1B8FE7 0%, #0057C8 60%, #003A99 100%)' }}>
      <div className="wrap">
        {/* Header */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.6 }}
          className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="h-px w-8 bg-white/50" />
            <span className="text-white/70 text-xs font-bold tracking-widest uppercase">WHAT WE PROVIDE</span>
            <span className="h-px w-8 bg-white/50" />
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-5xl text-white mb-4">
            Everything Your Business Needs to Scale
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Plug into Africa's telecom infrastructure with a single API.
          </p>
        </motion.div>

        {/* 5 cards: top row 3, bottom row 2 centered */}
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true }}>
          {/* Row 1 — 3 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
            {SERVICES.slice(0, 3).map((s, i) => (
              <motion.div key={i} variants={fadeUp}
                onClick={() => {}}
                className="rounded-2xl p-6 cursor-pointer transition-all duration-300 bg-white
                           hover:bg-blue1 hover:-translate-y-2
                           hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)] group"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4
                                bg-blue-50 group-hover:bg-white/20 transition-colors duration-300">
                  {s.icon}
                </div>
                <h3 className="font-display font-bold text-base leading-snug mb-3
                               text-blueDark group-hover:text-white transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500 group-hover:text-white/80 transition-colors duration-300">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Row 2 — 2 cards centered */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {SERVICES.slice(3, 5).map((s, i) => (
              <motion.div key={i} variants={fadeUp}
                onClick={() => {}}
                className="rounded-2xl p-6 cursor-pointer transition-all duration-300 bg-white
                           hover:bg-blue1 hover:-translate-y-2
                           hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)] group"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4
                                bg-blue-50 group-hover:bg-white/20 transition-colors duration-300">
                  {s.icon}
                </div>
                <h3 className="font-display font-bold text-base leading-snug mb-3
                               text-blueDark group-hover:text-white transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500 group-hover:text-white/80 transition-colors duration-300">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
