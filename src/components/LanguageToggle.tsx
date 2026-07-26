import type { Language } from '../types'

interface LanguageToggleProps {
  value: Language
  onChange: (language: Language) => void
}

export function LanguageToggle({ value, onChange }: LanguageToggleProps) {
  return (
    <div className="inline-flex rounded-full border border-slate-700/50 bg-slate-900/50 p-1 text-xs font-bold shadow-inner">
      {(['vi', 'en'] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => onChange(lang)}
          className={`rounded-full px-4 py-1.5 transition-all ${
            value === lang
              ? 'bg-slate-700 text-sky-400 shadow-sm'
              : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
          aria-pressed={value === lang}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
