'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '@/lib/content'

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d) => setIndex((i) => (i + d + gallery.length) % gallery.length), [])

  useEffect(() => {
    if (index === null) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, close, step])

  return (
    <section id="gallery" className="bg-ink py-24 text-cream lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5 text-cream/55">გალერეა</p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.3rem)] font-light leading-[1.12]">
              სტუდიის <span className="font-display italic">დღიური</span>
            </h2>
          </div>
          <p className="text-[0.95rem] leading-relaxed text-cream/65 lg:col-span-4 lg:col-start-9 lg:self-end">
            ინტერიერი, სამუშაო პროცესი და დეტალები, რომლებიც ÉLORA-ს ატმოსფეროს ქმნის. დააჭირე ფოტოს გასადიდებლად.
          </p>
        </div>

        <div className="columns-2 gap-3 sm:gap-5 lg:columns-3">
          {gallery.map((g, i) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden bg-brown text-left sm:mb-5"
              aria-label={`ფოტოს გადიდება: ${g.alt}`}
            >
              <div className={`relative ${g.ratio}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 30vw, 48vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
              </div>
              <span className="eyebrow absolute bottom-3 left-3 bg-ink/70 px-2.5 py-1.5 text-[0.6rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                {g.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {index !== null && (
        <div role="dialog" aria-modal="true" aria-label="ფოტოს დათვალიერება" className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4" onClick={close}>
          <div className="relative h-[78vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={gallery[index].src} alt={gallery[index].alt} fill sizes="90vw" className="object-contain" />
          </div>
          <p className="absolute bottom-6 left-1/2 w-[90%] -translate-x-1/2 text-center text-sm text-cream/70">
            {gallery[index].alt} · {index + 1}/{gallery.length}
          </p>
          <button type="button" onClick={close} aria-label="დახურვა" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center text-cream">
            <X strokeWidth={1.3} />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="წინა ფოტო" className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-cream sm:left-6">
            <ChevronLeft strokeWidth={1.2} size={30} />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="შემდეგი ფოტო" className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-cream sm:right-6">
            <ChevronRight strokeWidth={1.2} size={30} />
          </button>
        </div>
      )}
    </section>
  )
}
