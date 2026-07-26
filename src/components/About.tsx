import { motion } from 'framer-motion'
import type { AboutData } from '../types'

interface AboutProps {
  data: AboutData
}

export function About({ data }: AboutProps) {
  return (
    <motion.section
      id="about"
      className="section-shell mb-6 md:mb-8"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-subtitle">{data.subtitle}</p>
      <h3 className="section-title">{data.title}</h3>
      <p className="mt-4 leading-relaxed text-slate-400">{data.description}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {data.values.map((value, index) => (
          <motion.li
            key={value}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5 text-sm font-medium text-slate-300 shadow-sm transition hover:border-sky-500/50 hover:bg-slate-800/80 hover:text-sky-100"
          >
            <div className="mb-2 h-1 w-8 rounded-full bg-sky-500/50" />
            {value}
          </motion.li>
        ))}
      </ul>
    </motion.section>
  )
}
