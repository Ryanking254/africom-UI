import { motion } from 'framer-motion'
import { STATS } from '../data/content'

export default function Stats() {
  return (
    <section style={{ background: 'linear-gradient(135deg, #1B8FE7, #0057C8)' }} className="py-14">
      <div className="wrap grid grid-cols-2 lg:grid-cols-4 gap-8">
        {STATS.map((s, i) => (
          <motion.div key={i}
            initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ delay: i*0.1 }}
            className="text-center">
            <div className="font-display font-extrabold text-4xl lg:text-5xl text-white mb-2">{s.n}</div>
            <p className="text-white/70 text-sm font-medium">{s.l}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
