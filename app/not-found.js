import Image from 'next/image'
import Link from 'next/link'

export const metadata = { title: 'გვერდი ვერ მოიძებნა' }

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] lg:grid-cols-2">
      <div className="relative hidden bg-beige lg:block">
        <Image src="https://images.unsplash.com/photo-1560066984-138dadb4c035" alt="ÉLORA-ს სალონის მონოქრომული ინტერიერი" fill sizes="50vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center px-6 py-20 sm:px-16">
        <p className="font-display text-[1.8rem] tracking-[0.18em]">ÉLORA</p>
        <p className="mt-16 font-display text-[7rem] font-light italic leading-none text-taupe">404</p>
        <h1 className="mt-6 font-serif text-[2rem] font-light leading-tight">ეს გვერდი ვერ მოიძებნა.</h1>
        <p className="mt-4 max-w-md leading-relaxed text-brown/80">
          შესაძლოა ბმული მოძველებულია ან მისამართი შეცდომით არის აკრეფილი. დაბრუნდი მთავარ გვერდზე ან პირდაპირ ჩაეწერე ვიზიტზე.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="bg-brown px-7 py-4 text-center text-cream hover:bg-ink">მთავარ გვერდზე დაბრუნება</Link>
          <Link href="/#booking" className="border border-brown/40 px-7 py-4 text-center hover:border-brown">ჩაეწერე ვიზიტზე</Link>
        </div>
      </div>
    </main>
  )
}
