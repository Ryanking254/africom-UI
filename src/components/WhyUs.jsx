import { motion } from 'framer-motion'

const PROJECTS = [
  {
    category: 'INTERIOR',
    image: '/images/agha-khan-signage.webp',
    title: 'Aga Khan University Hospital',
  },
  {
    category: 'EXTERIOR',
    image: '/images/nairobi-hospital-outdoor.webp',
    title: 'Nairobi Hospital',
  },
  {
    category: 'MERCHANDISE',
    image: '/images/watu-merch.webp',
    title: 'Watu Credit — Safety Vests',
  },
  {
    category: 'SIGNAGE',
    image: '/images/agha-khan-signage.webp',
    title: 'Aga Khan University — Signage',
  },
]

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
}
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55 } }
}

export default function SelectedProjects() {
  return (
    <section id="why" className="py-20" style={{ background: '#F5F0E8' }}>
      <div className="wrap">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-blueDark">
            Selected Projects
          </h2>
        </motion.div>

        {/* 4-column project grid */}
        <motion.div
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {PROJECTS.map((project, i) => (
            <motion.div key={i} variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group cursor-pointer"
            >
              {/* Category label */}
              <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">
                {project.category}
              </p>

              {/* Image */}
              <div className="relative h-52 lg:h-64 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-blue1/0 group-hover:bg-blue1/20 transition-all duration-300 rounded-2xl" />
              </div>

              {/* Title */}
              <p className="mt-3 text-sm font-semibold text-blueDark group-hover:text-blue1 transition-colors leading-snug">
                {project.title}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
