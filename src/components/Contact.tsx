import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import type { ContactData } from '../types'

interface ContactProps {
  data: ContactData
}

export function Contact({ data }: ContactProps) {
  return (
    <motion.section
      id="contact"
      className="section-shell mb-2"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-subtitle">{data.subtitle}</p>
      <h3 className="section-title">{data.title}</h3>
      <p className="relative z-10 mt-4 text-slate-400">{data.description}</p>

      <div className="relative z-10 mt-8 grid gap-5 md:grid-cols-3">
        <motion.article
          className="group flex flex-col items-center rounded-2xl border border-slate-700/50 bg-slate-800/40 p-6 text-center transition-all hover:-translate-y-1 hover:border-sky-500/40 hover:bg-slate-800/80 hover:shadow-lg hover:shadow-sky-900/20"
          whileHover={{ scale: 1.02 }}
        >
          <div className="mb-4 rounded-full bg-sky-500/10 p-3 text-sky-400 transition-colors group-hover:bg-sky-500 group-hover:text-white">
            <Mail className="h-6 w-6" />
          </div>
          <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
            {data.emailLabel}
          </p>
          <a
            className="mt-2 block text-sm font-medium text-slate-200 transition-colors hover:text-sky-400"
            href={`mailto:${data.email}`}
          >
            {data.email}
          </a>
        </motion.article>

        <motion.article
          className="group flex flex-col items-center rounded-2xl border border-slate-700/50 bg-slate-800/40 p-6 text-center transition-all hover:-translate-y-1 hover:border-sky-500/40 hover:bg-slate-800/80 hover:shadow-lg hover:shadow-sky-900/20"
          whileHover={{ scale: 1.02 }}
        >
          <div className="mb-4 rounded-full bg-sky-500/10 p-3 text-sky-400 transition-colors group-hover:bg-sky-500 group-hover:text-white">
            <Phone className="h-6 w-6" />
          </div>
          <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
            {data.phoneLabel}
          </p>
          <a
            className="mt-2 block text-sm font-medium text-slate-200 transition-colors hover:text-sky-400"
            href={`tel:${data.phone.replace(/\s+/g, '')}`}
          >
            {data.phone}
          </a>
        </motion.article>

        <motion.article
          className="group flex flex-col items-center rounded-2xl border border-slate-700/50 bg-slate-800/40 p-6 text-center transition-all hover:-translate-y-1 hover:border-sky-500/40 hover:bg-slate-800/80 hover:shadow-lg hover:shadow-sky-900/20"
          whileHover={{ scale: 1.02 }}
        >
          <div className="mb-4 rounded-full bg-sky-500/10 p-3 text-sky-400 transition-colors group-hover:bg-sky-500 group-hover:text-white">
            <MapPin className="h-6 w-6" />
          </div>
          <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
            {data.addressLabel}
          </p>
          <p className="mt-2 text-sm font-medium text-slate-200">{data.address}</p>
        </motion.article>
      </div>
    </motion.section>
  )
}
