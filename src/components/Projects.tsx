import { motion } from 'framer-motion'
import type { Language, ProjectsData } from '../types'

interface ProjectsProps {
  data: ProjectsData
  language: Language
}

const labels = {
  vi: {
    client: 'Doanh nghiệp',
    role: 'Vai trò',
    team: 'Team',
    highlights: 'Highlights',
  },
  en: {
    client: 'Client',
    role: 'Role',
    team: 'Team',
    highlights: 'Highlights',
  },
} as const

export function Projects({ data, language }: ProjectsProps) {
  const t = labels[language]

  return (
    <motion.section
      id="projects"
      className="section-shell relative z-10 mb-6 md:mb-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-subtitle">{data.subtitle}</p>
      <h3 className="section-title">{data.title}</h3>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {data.items.map((project, index) => (
          <motion.article
            key={`${project.name}-${project.period}`}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-3xl border border-slate-700/50 bg-slate-800/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-800/80 hover:shadow-2xl hover:shadow-sky-900/20"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-400">
                {project.period}
              </p>
              <h4 className="mt-2 text-2xl font-bold text-slate-100">{project.name}</h4>
              <p className="mt-2 text-sm text-slate-400">
              <strong className="text-slate-300">{t.client}:</strong> {project.client}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                <strong className="text-slate-300">{t.role}:</strong> {project.role}{' '}
                <span className="mx-1 text-slate-600">•</span>{' '}
                <strong className="text-slate-300">{t.team}:</strong> {project.teamSize}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={`${project.name}-${tech}`}
                    className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-700/50 pt-4">
              <h5 className="text-sm font-bold text-slate-200">{t.highlights}</h5>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="text-sky-500">▹</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
