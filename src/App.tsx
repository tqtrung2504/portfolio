import { useMemo, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { getContent } from './data'
import type { Language } from './types'

function App() {
  const [language, setLanguage] = useState<Language>('vi')
  const content = useMemo(() => getContent(language), [language])

  return (
    <div className="min-h-screen">
      <Header
        navigation={content.navigation}
        language={language}
        onLanguageChange={setLanguage}
      />

      <main className="mx-auto mt-10 max-w-5xl px-4 sm:px-6 lg:px-8">
        <Hero data={content.hero} />
        <About data={content.about} />
        <Skills data={content.skills} />
        <Education data={content.education} />
        <Experience data={content.experience} />
        <Projects data={content.projects} language={language} />
        <Contact data={content.contact} />
      </main>

      <footer className="mx-auto mt-20 max-w-5xl px-4 py-8 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
        <div className="border-t border-slate-800/80 pt-8">{content.footer}</div>
      </footer>
    </div>
  )
}

export default App
