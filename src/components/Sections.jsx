import { useState } from 'react'
import { profile } from '../data/content.js'

const Section = ({ id, title, children, className = '' }) => (
  <section id={id} className={`py-20 border-t border-gray-100 ${className}`}>
    <h2 className="text-sm font-semibold uppercase tracking-widest text-accent mb-10">{title}</h2>
    {children}
  </section>
)

const Tag = ({ children }) => (
  <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
    {children}
  </span>
)

export function Navbar({ t, lang, setLang }) {
  const [open, setOpen] = useState(false)
  const links = Object.entries(t.nav)
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/85 backdrop-blur border-b border-gray-100">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 h-16">
        <a href="#top" className="font-bold text-gray-900 tracking-tight">JC<span className="text-accent">.</span></a>
        <div className="hidden md:flex items-center gap-7">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="text-sm text-gray-600 hover:text-gray-900 transition">{label}</a>
          ))}
          <LangSwitch lang={lang} setLang={setLang} />
        </div>
        <div className="flex md:hidden items-center gap-3">
          <LangSwitch lang={lang} setLang={setLang} />
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="p-2 text-gray-700">
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-3">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="text-gray-700">{label}</a>
          ))}
        </div>
      )}
    </header>
  )
}

function LangSwitch({ lang, setLang }) {
  return (
    <div className="flex rounded-full border border-gray-200 p-0.5 text-xs font-semibold">
      {['fr', 'en'].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-2.5 py-1 uppercase transition ${lang === l ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'}`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

export function Hero({ t, lang }) {
  return (
    <section id="top" className="pt-40 pb-24">
      <p className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700 mb-8">
        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" /> {t.available}
      </p>
      <p className="text-gray-500 text-lg">{t.greeting}</p>
      <h1 className="mt-2 text-5xl sm:text-6xl font-bold tracking-tight text-gray-900">{profile.name}</h1>
      <p className="mt-4 text-2xl sm:text-3xl font-semibold text-gray-700">{t.title}</p>
      <p className="mt-3 text-lg text-accent font-medium">{t.subtitle}</p>
      <p className="mt-2 text-gray-500">📍 {t.location}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#contact" className="rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-700 transition">
          {t.ctaContact}
        </a>
        <a href={profile.cv[lang]} download className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-900 hover:border-gray-900 transition">
          {t.ctaCv}
        </a>
        <SocialLinks />
      </div>
    </section>
  )
}

function SocialLinks() {
  const cls = 'flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900 transition'
  return (
    <>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={cls}>
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
      </a>
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={cls}>
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .3a12 12 0 00-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 011.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0012 .3"/></svg>
      </a>
    </>
  )
}

export function About({ t }) {
  return (
    <Section id="about" title={t.title}>
      <div className="grid gap-12 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4 text-lg leading-relaxed text-gray-700">
          {t.text.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="space-y-6">
          {t.stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-gray-900">{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function Experience({ t }) {
  return (
    <Section id="experience" title={t.title}>
      <div className="space-y-14">
        {t.items.map((job) => (
          <article key={job.company} className="grid gap-4 md:grid-cols-4">
            <p className="text-sm text-gray-500 pt-1">{job.period}</p>
            <div className="md:col-span-3">
              <h3 className="text-xl font-semibold text-gray-900">{job.role}</h3>
              <p className="text-gray-600">{job.company} · {job.place}</p>
              <ul className="mt-4 space-y-2 text-gray-700">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{pt}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">{job.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Projects({ t }) {
  return (
    <Section id="projects" title={t.title}>
      <p className="-mt-6 mb-10 text-gray-600">{t.subtitle}</p>
      <div className="grid gap-6 sm:grid-cols-2">
        {t.items.map((p) => (
          <article key={p.name} className="flex flex-col rounded-2xl border border-gray-200 p-6 hover:border-gray-400 hover:shadow-sm transition">
            <p className="text-xs font-medium text-accent">{p.context}</p>
            <h3 className="mt-2 text-lg font-semibold text-gray-900">{p.name}</h3>
            <p className="mt-3 flex-1 text-gray-600 leading-relaxed">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
            {p.link && (
              <a href={p.link} target="_blank" rel="noreferrer" className="mt-5 text-sm font-semibold text-gray-900 hover:text-accent">
                {t.viewProject} →
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Skills({ t }) {
  return (
    <Section id="skills" title={t.title}>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {t.groups.map((g) => (
          <div key={g.name}>
            <h3 className="mb-4 font-semibold text-gray-900">{g.name}</h3>
            <div className="flex flex-wrap gap-2">{g.items.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Education({ t }) {
  return (
    <Section id="education" title={t.title}>
      <div className="space-y-8">
        {t.items.map((e) => (
          <div key={e.degree} className="grid gap-1 md:grid-cols-4">
            <p className="text-sm text-gray-500 pt-1">{e.period}</p>
            <div className="md:col-span-3">
              <h3 className="text-lg font-semibold text-gray-900">{e.degree}</h3>
              <p className="text-gray-600">{e.school}</p>
            </div>
          </div>
        ))}
      </div>
      <ul className="mt-12 grid gap-3 sm:grid-cols-2">
        {t.awards.map((a) => (
          <li key={a} className="rounded-xl bg-gray-50 px-5 py-4 text-gray-800">{a}</li>
        ))}
      </ul>
    </Section>
  )
}

export function Contact({ t }) {
  return (
    <Section id="contact" title="Contact">
      <div className="rounded-3xl bg-gray-900 px-8 py-14 text-center sm:px-16">
        <h3 className="text-3xl sm:text-4xl font-bold text-white">{t.title}</h3>
        <p className="mx-auto mt-4 max-w-xl text-gray-300">{t.text}</p>
        <a href={`mailto:${profile.email}`} className="mt-8 inline-block rounded-lg bg-white px-6 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-200 transition">
          {t.email}
        </a>
        <p className="mt-4 text-sm text-gray-400">{profile.email}</p>
      </div>
    </Section>
  )
}
