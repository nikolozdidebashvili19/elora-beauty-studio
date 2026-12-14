'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { nav, business } from '@/lib/content'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? 'bg-cream text-ink shadow-[0_1px_0_rgba(51,40,32,0.12)]' : 'bg-transparent text-cream'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#top" className="group flex items-baseline gap-3" aria-label="ÉLORA BEAUTY STUDIO — მთავარი">
          <span className="font-display text-[1.9rem] leading-none tracking-[0.18em]">ÉLORA</span>
          <span className="eyebrow hidden text-[0.6rem] opacity-70 sm:inline">Beauty Studio</span>
        </a>

        <nav aria-label="მთავარი ნავიგაცია" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[0.92rem]">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#booking"
            className={`hidden border px-5 py-2.5 text-[0.85rem] transition-colors duration-300 sm:inline-block ${
              solid ? 'border-brown bg-brown text-cream hover:bg-ink' : 'border-cream/70 hover:bg-cream hover:text-ink'
            }`}
          >
            ჩაეწერე ვიზიტზე
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'მენიუს დახურვა' : 'მენიუს გახსნა'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X size={22} strokeWidth={1.3} />
            ) : (
              <span className="flex w-6 flex-col gap-[6px]" aria-hidden="true">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-4 self-end bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[4.5rem] bottom-0 bg-cream text-ink transition-[opacity,visibility] duration-400 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="მობილური ნავიგაცია" className="flex h-full flex-col justify-between px-6 pb-10 pt-8">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li key={item.href} className="border-b border-brown/15">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 font-serif text-[1.65rem] font-light"
                >
                  {item.label}
                  <span className="font-display text-base italic text-taupe">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="space-y-5">
            <a href="#booking" onClick={() => setOpen(false)} className="block bg-brown py-4 text-center text-cream">
              ჩაეწერე ვიზიტზე
            </a>
            <a href={business.phoneHref} className="block text-center text-sm text-taupe">
              {business.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
