import { createContext, useContext, useMemo, useState } from 'react'

const translations = {
  pl: {
    nav: { home: "Strona główna", about: "O nas", contact: "Kontakt", language: "Język" },
    hero: {
      title: "Automatyzacje procesów biznesowych",
      subtitle: "Przyspiesz działanie firmy dzięki inteligentnym workflow i integracjom.",
      ctaPrimary: "Umów demo",
      ctaSecondary: "Zobacz ofertę"
    },
    features: {
      title: "Co robimy",
      items: [
        { title: "Integracje systemów", desc: "Łączymy CRM, ERP, e‑commerce i narzędzia SaaS." },
        { title: "Workflow no‑code/low‑code", desc: "Budujemy automatyzacje w oparciu o wiodące platformy." },
        { title: "AI w praktyce", desc: "Wdrażamy asystentów i analitykę predykcyjną." },
      ]
    },
    cta: {
      title: "Gotowi na start?",
      subtitle: "Pokażemy szybkie wygrane w 14 dni.",
      button: "Porozmawiajmy"
    },
    footer: {
      rights: "© {year} CracovAutomationHub. Wszelkie prawa zastrzeżone."
    },
    about: {
      title: "O CracovAutomationHub",
      body: "Jesteśmy zespołem inżynierów i konsultantów z Krakowa. Projektujemy i wdrażamy automatyzacje, które realnie oszczędzają czas zespołów: od integracji API, przez przepływy w narzędziach no‑code, po dostosowane mikroserwisy."
    },
    contact: {
      title: "Kontakt",
      subtitle: "Daj znać, z czym możemy pomóc — wrócimy do Ciebie tego samego dnia roboczego.",
      name: "Imię i nazwisko",
      email: "Email",
      company: "Firma",
      message: "Wiadomość",
      send: "Wyślij",
      success: "Dziękujemy! Wrócimy z odpowiedzią niebawem."
    }
  },
  en: {
    nav: { home: "Home", about: "About", contact: "Contact", language: "Language" },
    hero: {
      title: "Business process automation",
      subtitle: "Accelerate your company with smart workflows and integrations.",
      ctaPrimary: "Book a demo",
      ctaSecondary: "See services"
    },
    features: {
      title: "What we do",
      items: [
        { title: "System integrations", desc: "We connect CRM, ERP, e‑commerce and SaaS tools." },
        { title: "No‑code/low‑code workflows", desc: "We build automations on top of leading platforms." },
        { title: "Applied AI", desc: "We deploy assistants and predictive analytics." },
      ]
    },
    cta: {
      title: "Ready to begin?",
      subtitle: "We’ll show quick wins in 14 days.",
      button: "Let’s talk"
    },
    footer: {
      rights: "© {year} CracovAutomationHub. All rights reserved."
    },
    about: {
      title: "About CracovAutomationHub",
      body: "We are a Kraków‑based team of engineers and consultants. We design and implement automations that truly save teams time: from API integrations and no‑code workflows to custom microservices."
    },
    contact: {
      title: "Contact",
      subtitle: "Tell us how we can help — we’ll get back to you the same business day.",
      name: "Full name",
      email: "Email",
      company: "Company",
      message: "Message",
      send: "Send",
      success: "Thanks! We’ll get back to you shortly."
    }
  }
}

const I18nContext = createContext()

export function I18nProvider({ children }) {
  const [lang, setLang] = useState('pl')
  const t = useMemo(() => translations[lang], [lang])
  const value = useMemo(() => ({ lang, setLang, t }), [lang, t])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
