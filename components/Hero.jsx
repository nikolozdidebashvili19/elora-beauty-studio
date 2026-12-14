import Image from 'next/image'
import { images, business } from '@/lib/content'

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-brown text-cream">
      <Image
        src={images.hero}
        alt="კოსმეტოლოგი სახის მოვლის პროცედურას ატარებს ÉLORA-ს კაბინეტში"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="hero-zoom -z-10 object-cover object-[50%_30%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(29,27,25,0.55)_0%,rgba(29,27,25,0.1)_32%,rgba(29,27,25,0.25)_55%,rgba(29,27,25,0.82)_100%)]" />

      <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 pt-32 sm:px-8 lg:px-12 lg:pb-14">
        <p className="eyebrow mb-6 text-cream/80">თბილისი · 2019 წლიდან</p>

        <div className="grid items-end gap-10 lg:grid-cols-12">
          <h1 className="font-serif text-[clamp(2.7rem,8.4vw,7.6rem)] font-light leading-[1.02] tracking-[-0.01em] lg:col-span-8">
            სილამაზე
            <br />
            <span className="font-display italic">დეტალებშია.</span>
          </h1>

          <div className="lg:col-span-4 lg:pb-4">
            <p className="max-w-sm text-[1.02rem] leading-relaxed text-cream/85">
              აღმოაჩინე თავის მოვლის ახალი გამოცდილება. შენი სილამაზე ჩვენს პროფესიონალიზმთან ერთად.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#booking" className="bg-cream px-7 py-4 text-center text-[0.92rem] text-ink transition-colors duration-300 hover:bg-beige">
                დაჯავშნე ვიზიტი
              </a>
              <a href="#services" className="border border-cream/60 px-7 py-4 text-center text-[0.92rem] transition-colors duration-300 hover:border-cream hover:bg-cream/10">
                ჩვენი მომსახურება
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/25 pt-5 text-[0.8rem] text-cream/70">
          <span>{business.address}</span>
          <span className="hidden sm:inline">{business.hours[0].days} · {business.hours[0].time}</span>
          <a href={business.phoneHref} className="hover:text-cream">{business.phone}</a>
        </div>
      </div>
    </section>
  )
}
