import { motion } from 'framer-motion'
import type { EducationData } from '../types'

interface EducationProps {
  data: EducationData
}

export function Education({ data }: EducationProps) {
  return (
    <motion.section
      id="education"
      className="section-shell mb-6 md:mb-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-subtitle">{data.subtitle}</p>
      <h3 className="section-title">{data.title}</h3>
      <div className="mt-6 space-y-4">
        {data.items.map((item, index) => (
          <motion.article
            key={`${item.school}-${item.period}`}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`rounded-2xl border bg-slate-800/40 p-6 transition hover:bg-slate-800/60 ${
              item.achievement
                ? 'border-sky-500/40 shadow-lg shadow-sky-900/20'
                : 'border-slate-700/50'
            }`}
          >
            <p className="text-sm font-bold tracking-widest text-sky-400">{item.period}</p>
            <h4 className="mt-2 text-xl font-bold text-slate-100">{item.school}</h4>
            <p className="text-sm text-slate-400">{item.major}</p>
            {item.achievement ? (
              <p className="mt-4 inline-block rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-300">
                {item.achievement}
              </p>
            ) : null}
          </motion.article>
        ))}
      </div>

      {data.recognitionLinks.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 rounded-2xl border border-slate-700/50 bg-slate-900/50 p-6 shadow-inner"
        >
          <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-slate-400">
            {data.recognitionTitle}
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {data.recognitionLinks.map((link) => (
              <li key={link.url} className="flex items-start gap-2">
                <span className="mt-0.5 text-sky-500">↗</span>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-sky-400 transition-colors hover:text-sky-300 hover:underline"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      ) : null}
    </motion.section>
  )
}
