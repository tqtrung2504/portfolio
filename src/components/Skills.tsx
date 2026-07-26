import { motion } from 'framer-motion'
import type { SkillsData } from '../types'

interface SkillsProps {
  data: SkillsData
}

export function Skills({ data }: SkillsProps) {
  return (
    <motion.section
      id="skills"
      className="section-shell mb-6 md:mb-8"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-subtitle">{data.subtitle}</p>
      <h3 className="section-title">{data.title}</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.groups.map((group) => (
          <article
            key={group.title}
            className="group relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5 transition-all hover:-translate-y-1 hover:border-sky-500/40 hover:bg-slate-800/80 hover:shadow-lg hover:shadow-sky-900/20"
          >
            <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-sky-400 group-hover:text-sky-300">
              {group.title}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="block h-1.5 w-1.5 rounded-full bg-sky-500/50" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </motion.section>
  )
}
