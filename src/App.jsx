import { useEffect, useState } from 'react'
import { content } from './data/content.js'
import { Navbar, Hero, About, Experience, Projects, Skills, Education, Contact } from './components/Sections.jsx'

function getInitialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'fr' || saved === 'en') return saved
  } catch {}
  return navigator.language?.startsWith('fr') ? 'fr' : 'en'
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang])

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased">
      <Navbar t={t} lang={lang} setLang={setLang} />
      <main className="mx-auto max-w-5xl px-6">
        <Hero t={t.hero} lang={lang} />
        <About t={t.about} />
        <Experience t={t.experience} />
        <Projects t={t.projects} />
        <Skills t={t.skills} />
        <Education t={t.education} />
        <Contact t={t.contact} />
      </main>
      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} — {t.footer}
      </footer>
    </div>
  )
}
