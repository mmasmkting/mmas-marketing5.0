import React, { useState } from 'react'
import { translations } from './i18n/translations'
import logo from './assets/logo.png'
import p1 from './assets/project-1.jpg'
import p2 from './assets/project-2.jpg'
import p3 from './assets/project-3.jpg'

export default function App() {
  const [lang, setLang] = useState('en')
  const t = translations[lang]

  return (
    <div className="min-h-screen bg-white text-mmasBlack antialiased">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="MMAS Logo" className="w-12 h-12 object-contain rounded-2xl" />
            <div>
              <h1 className="text-lg font-semibold">MMAS Marketing</h1>
              <p className="text-xs text-gray-500">Strategy, creativity & results</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm text-slate-600 items-center">
            <a href="#services" className="hover:text-slate-900">{t.nav.services}</a>
            <a href="#portfolio" className="hover:text-slate-900">{t.nav.portfolio}</a>
            <a href="#contact" className="hover:text-slate-900">{t.nav.contact}</a>
            <div className="ml-4 flex items-center gap-2">
              <button onClick={() => setLang('en')} aria-label="English">🇺🇸</button>
              <button onClick={() => setLang('es')} aria-label="Español">🇲🇽</button>
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">{t.hero.title}</h2>
            <p className="mt-4 text-lg text-slate-600">{t.hero.subtitle}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 bg-mmasBlue text-white rounded-lg shadow">Work with us</a>
              <a href="#portfolio" className="inline-flex items-center gap-2 px-4 py-3 border rounded-lg text-sm">See portfolio</a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="bg-white border p-4 rounded-lg text-center">
                <div className="text-2xl font-bold">+120%</div>
                <div className="text-xs text-slate-500">Average campaign growth</div>
              </div>
              <div className="bg-white border p-4 rounded-lg text-center">
                <div className="text-2xl font-bold">30+</div>
                <div className="text-xs text-slate-500">Brands helped</div>
              </div>
              <div className="bg-white border p-4 rounded-lg text-center">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-xs text-slate-500">Monitoring & support</div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-6 border shadow-sm">
              <img src={p1} alt="Marketing" className="w-full rounded-lg object-cover h-72" />
              <div className="mt-4">
                <h3 className="font-semibold">Integrated campaigns</h3>
                <p className="text-sm text-slate-500 mt-1">Creative strategy + technical execution.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mt-20">
          <h3 className="text-2xl font-bold">{t.servicesTitle}</h3>
          <p className="text-slate-600 mt-2">End-to-end services for brands that want to grow.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.services.map((s, i) => (
              <div key={i} className="bg-white border rounded-xl p-6">
                <h4 className="font-semibold">{s}</h4>
                <p className="text-sm text-slate-500 mt-3">Custom approach tailored to each client.</p>
              </div>
            ))}
          </div>
        </section>

        <section id="portfolio" className="mt-16">
          <h3 className="text-2xl font-bold">{t.portfolioTitle}</h3>
          <p className="text-slate-600 mt-2">Selected projects.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-white border rounded-xl overflow-hidden">
              <img src={p1} alt="Project 1" className="w-full h-40 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold">Social Media Strategy</h4>
                <p className="text-sm text-slate-500 mt-2">We developed a full social media plan increasing reach by 250%.</p>
              </div>
            </article>

            <article className="bg-white border rounded-xl overflow-hidden">
              <img src={p2} alt="Project 2" className="w-full h-40 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold">Brand Identity Design</h4>
                <p className="text-sm text-slate-500 mt-2">Complete rebranding for a fashion startup.</p>
              </div>
            </article>

            <article className="bg-white border rounded-xl overflow-hidden">
              <img src={p3} alt="Project 3" className="w-full h-40 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold">Digital Ads Campaign</h4>
                <p className="text-sm text-slate-500 mt-2">Optimized Meta Ads campaigns with measurable ROI.</p>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="mt-20 bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-2xl font-bold">Contact</h3>
              <p className="text-slate-600 mt-2">Tell us about your project and we’ll propose a strategy.</p>

              <div className="mt-6 space-y-4 text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5">{/* mail icon placeholder */}</svg>
                  <a href="mailto:mmas.mkting@gmail.com" className="underline">mmas.mkting@gmail.com</a>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5">{/* fb icon placeholder */}</svg>
                  <span className="text-slate-500">Facebook (coming soon)</span>
                </div>
              </div>
            </div>

            <form onSubmit={(e)=>{e.preventDefault(); window.location.href = 'mailto:mmas.mkting@gmail.com?subject=Contact from website&body=' + encodeURIComponent('Name:%0AEmail:%0AMessage:%0A')}} className="bg-white border rounded-xl p-6">
              <label className="block text-sm">Name</label>
              <input required className="w-full mt-2 p-2 border rounded-md" placeholder="Your name" />

              <label className="block text-sm mt-3">Email / Phone</label>
              <input required className="w-full mt-2 p-2 border rounded-md" placeholder="email or phone" />

              <label className="block text-sm mt-3">Message</label>
              <textarea required className="w-full mt-2 p-2 border rounded-md" rows={4} placeholder="Tell us about your project"></textarea>

              <div className="mt-4 flex items-center justify-between">
                <button type="submit" className="px-4 py-2 bg-mmasBlue text-white rounded-lg">Send message</button>
                <div className="text-xs text-slate-500">We reply in 1-2 business days</div>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-slate-600">© 2025 MMAS Marketing. All rights reserved.</div>
          <div className="text-sm text-slate-600">Made with ❤️ — Strategy • Content • Ads</div>
        </div>
      </footer>
    </div>
  )
}