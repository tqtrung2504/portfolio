import type { NavItem } from '../types'
import { LanguageToggle } from './LanguageToggle'
import type { Language } from '../types'

interface HeaderProps {
  navigation: NavItem[]
  language: Language
  onLanguageChange: (language: Language) => void
}

export function Header({ navigation, language, onLanguageChange }: HeaderProps) {
  return (
    <header className="sticky top-6 z-50 mx-auto max-w-5xl animate-fade-up rounded-2xl border border-slate-700/50 bg-slate-900/70 shadow-lg shadow-sky-900/10 backdrop-blur-md">
      <nav className="no-scrollbar flex items-center justify-between gap-6 overflow-x-auto px-6 py-4">
        <ul className="flex min-w-max items-center gap-6 text-base font-semibold text-slate-300">
          {navigation.map((item) => (
            <li key={item.id}>
              <a
                className="transition-colors hover:text-sky-400 focus:text-sky-400 focus:outline-none"
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <LanguageToggle value={language} onChange={onLanguageChange} />
      </nav>
    </header>
  )
}
