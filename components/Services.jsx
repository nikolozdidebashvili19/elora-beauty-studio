'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/lib/content'
import Reveal from './Reveal'

export default function Services() {
  const [active, setActive] = useState(0)
  const current = services[active]

  return (
    <section id="services" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-5 text-taupe">მომსახურება</p>
          <h2 className="font-serif text-[clamp(2.1rem,4.4vw,3.6rem)] font-light leading-[1.1]">
            ყველაფერი, რაც შენს <span className="font-display italic">რიტუალს</span> სჭირდება
          </h2>
        </Reveal>
        <Reveal delay={120} className="text-[1rem] leading-relaxed text-brown/80 lg:col-span-4 lg:col-start-8 lg:self-end">
          ფასები მითითებულია საწყისი ღირებულებით. საბოლოო თანხა დამოკიდებულია თმის სიგრძეზე, პროცედურის სირთულესა და გამოყენებულ პროდუქციაზე — სპეციალისტი მას ვიზიტის დასაწყისში შეგითანხმებს.
        </Reveal>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Desktop: one large photograph follows the service you point at */}
        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="sticky top-28">
            <div className="relative aspect-[4/5] overflow-hidden bg-beige">
              {services.map((s, i) => (
                <Image
                  key={s.id}
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width:1440px) 560px, 38vw"
                  className={`object-cover transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
            </div>
            <div className="mt-4 flex items-baseline justify-between text-sm text-taupe">
              <span className="font-display text-lg italic">{String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
              <span>{current.duration}</span>
            </div>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {services.map((s, i) => (
            <li key={s.id} className="border-t border-brown/20 last:border-b">
              <div
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group grid grid-cols-[88px_1fr] gap-5 py-7 sm:grid-cols-[120px_1fr] lg:grid-cols-[3.5rem_1fr_auto] lg:gap-8 lg:py-9"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-beige lg:hidden">
                  <Image src={s.image} alt={s.alt} fill sizes="120px" className="object-cover" />
                </div>
                <span className="hidden font-display text-xl italic text-taupe lg:block">{String(i + 1).padStart(2, '0')}</span>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 lg:block">
                    <h3 className={`font-serif text-[1.45rem] font-light transition-colors duration-300 sm:text-[1.75rem] ${i === active ? 'lg:text-ink' : 'lg:text-brown/70'}`}>
                      {s.name}
                    </h3>
                    <p className="font-display text-[1.35rem] lg:hidden">{s.price} ₾-დან</p>
                  </div>
                  <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-brown/75">{s.text}</p>
                  <a
                    href={`#booking`}
                    onClick={() => window.dispatchEvent(new CustomEvent('elora:select-service', { detail: s.id }))}
                    className="mt-4 inline-flex items-center gap-1.5 text-[0.85rem] text-brown underline decoration-brown/30 underline-offset-4 hover:decoration-brown"
                  >
                    დაჯავშნა <ArrowUpRight size={14} strokeWidth={1.4} />
                  </a>
                </div>

                <p className="hidden whitespace-nowrap text-right lg:block">
                  <span className="font-display text-[2rem] leading-none">{s.price}</span>
                  <span className="ml-1 text-sm text-taupe">₾-დან</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
