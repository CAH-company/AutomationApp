import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import { I18nProvider, useI18n } from './i18n.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'

function Brand() {
  return (
    <Link to="/" className="flex items-center">
      <img
        src="/logo.svg"   // <-- Twój plik SVG w katalogu public/
        alt="CracovAutomationHub"
        className="h-10 md:h-12 object-contain"
      />
    </Link>
  )
}

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-500">{t.nav.language}</span>
      <div className="btn-group" role="group" aria-label="Language switch">
        <button className={`btn btn-sm ${lang==='pl'?'btn-dark':'btn-outline-dark'}`} onClick={()=>setLang('pl')}>PL</button>
        <button className={`btn btn-sm ${lang==='en'?'btn-dark':'btn-outline-dark'}`} onClick={()=>setLang('en')}>EN</button>
      </div>
    </div>
  )
}

function Navbar() {
  const { t } = useI18n()
  const linkClass = ({isActive}) => "px-3 py-2 rounded-xl " + (isActive ? "bg-brand text-white" : "text-gray-700 hover:bg-brand/10")
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Brand />
        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/" className={linkClass}>{t.nav.home}</NavLink>
          <NavLink to="/about" className={linkClass}>{t.nav.about}</NavLink>
          <NavLink to="/contact" className={linkClass}>{t.nav.contact}</NavLink>
        </div>
        <LanguageSwitch />
      </div>
    </nav>
  )
}

function Hero() {
  const { t } = useI18n()
  return (
    <header className="relative overflow-hidden">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-20 bg-gradient-to-tr from-blue-300 to-green-300"></div>
      <div className="container mx-auto px-4 py-20 md:py-28 text-center">
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
          {t.hero.title}
        </h1>
        <p className="mt-5 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          {t.hero.subtitle}
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
        <Link to="/contact" className="btn btn-lg btn-rounded shadow text-white" style={{ backgroundColor: '#4c8bf5' }}>{t.hero.ctaPrimary}</Link>
        <a href="#services" className="btn btn-lg btn-rounded border-2" style={{ borderColor: '#4c8bf5', color: '#4c8bf5' }}>{t.hero.ctaSecondary}</a>
        </div>
      </div>
    </header>
  )
}

function Services() {
  const { t } = useI18n()
  return (
    <section id="services" className="container mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-extrabold mb-8">{t.features.title}</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {t.features.items.map((it, idx) => (
          <div key={idx} className="p-6 rounded-2xl shadow-sm bg-white border hover:shadow-md transition">
            <div className="h-10 w-10 rounded-xl bg-gray-900 mb-4"></div>
            <h3 className="font-bold text-lg">{it.title}</h3>
            <p className="text-gray-600 mt-2">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function CTA() {
  const { t } = useI18n()
  return (
    <section className="container-narrow mx-auto px-4 py-14">
      <div className="rounded-3xl p-8 md:p-10 bg-gray-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-extrabold">{t.cta.title}</h3>
          <p className="text-gray-300 mt-1">{t.cta.subtitle}</p>
        </div>
        <Link to="/contact" className="btn btn-lg btn-rounded shadow text-white" style={{ backgroundColor: '#4c8bf5' }}>{t.cta.button}</Link>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()
  return (
    <footer className="mt-16 border-t">
      <div className="container mx-auto px-4 py-6 flex items-center justify-between text-sm">
        <Brand />
        <span className="text-gray-500">{t.footer.rights.replace('{year}', year)}</span>
      </div>
    </footer>
  )
}

function HomePage() {
  return (<>
    <Hero />
    <Services />
    <CTA />
  </>)
}

function AboutPage() {
  const { t } = useI18n()
  return (
    <div className="container-narrow mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold mb-4">{t.about.title}</h1>
      <p className="text-gray-700 leading-8">{t.about.body}</p>
    </div>
  )
}

function ContactPage() {
  const { t } = useI18n()
  const [sent, setSent] = useState(false)
  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }
  return (
    <div className="container-narrow mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold mb-2">{t.contact.title}</h1>
      <p className="text-gray-600 mb-8">{t.contact.subtitle}</p>
      {sent ? (
        <div className="alert alert-success rounded-2xl">{t.contact.success}</div>
      ) : (
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="form-label">{t.contact.name}</label>
            <input className="form-control rounded-xl" required />
          </div>
          <div>
            <label className="form-label">{t.contact.email}</label>
            <input type="email" className="form-control rounded-xl" required />
          </div>
        </div>
        <div>
          <label className="form-label">{t.contact.company}</label>
          <input className="form-control rounded-xl" />
        </div>
        <div>
          <label className="form-label">{t.contact.message}</label>
          <textarea className="form-control rounded-xl" rows="5" required></textarea>
        </div>
        <button type="submit" className="btn btn-dark btn-rounded w-fit">{t.contact.send}</button>
      </form>
      )}
    </div>
  )
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </I18nProvider>
  )
}
