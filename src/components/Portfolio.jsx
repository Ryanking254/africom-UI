import { useState } from 'react'
import { motion } from 'framer-motion'
import { PORTFOLIO } from '../data/content'

export default function Portfolio() {
  const [active, setActive] = useState(1)

  return (
    <section id="portfolio" className="py-20" style={{ background:'#0B1120' }}>
      <div className="wrap">

        {/* Header */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.6 }}
          className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="h-px w-8 bg-white/30" />
            <span className="text-white/50 text-xs font-bold tracking-widest uppercase">OUR PORTFOLIO</span>
            <span className="h-px w-8 bg-white/30" />
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-5xl text-white">
            Featured Projects
          </h2>
        </motion.div>

        {/* 4-col cards — exactly like IT-Tech blog section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {PORTFOLIO.map((p, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay: i*0.1 }}
              onClick={() => setActive(i)}
              whileHover={{ y:-6 }}
              className={`rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ${
                active === i ? 'ring-2 ring-blue1' : ''
              }`}
              style={{ background: active===i ? '#1B8FE7' : '#1a2235' }}
            >
              {/* Photo */}
              <div className="h-40 overflow-hidden">
                <img src={p.img} alt={p.title}
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"/>
              </div>

              {/* Content */}
              <div className="p-5">
                <span className={`text-xs font-bold px-3 py-1 rounded-full mb-3 inline-block ${
                  active===i ? 'bg-white/20 text-white' : 'bg-blue1/20 text-blue1'
                }`}>
                  {p.tag}
                </span>
                <h3 className="font-display font-bold text-sm text-white leading-snug mb-2">{p.title}</h3>
                <p className="text-xs text-white/60 mb-4">{p.result}</p>
                <button className={`btn-read ${active===i ? 'text-white' : ''}`}>
                  READ MORE ↗
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dot indicators like IT-Tech */}
        <div className="flex justify-center gap-2">
          {PORTFOLIO.map((_,i) => (
            <motion.button key={i} onClick={() => setActive(i)}
              animate={{ width: i===active ? 32 : 8, backgroundColor: i===active ? '#1B8FE7' : '#ffffff30' }}
              className="h-2 rounded-full"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
