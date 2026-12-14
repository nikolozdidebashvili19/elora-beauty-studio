import Image from 'next/image'
import { specialists } from '@/lib/content'
import Reveal from './Reveal'

// Staggered vertical offsets give the row an editorial rhythm instead of a uniform card grid.
const offsets = ['lg:mt-0', 'lg:mt-24', 'lg:mt-10', 'lg:mt-32']

export default function Specialists() {
  return (
    <section id="team" className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pb-36 lg:pt-44">
      <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Reveal>
          <p className="eyebrow mb-5 text-taupe">სპეციალისტები</p>
          <h2 className="max-w-2xl font-serif text-[clamp(2rem,4vw,3.3rem)] font-light leading-[1.12]">
            ხელები, რომლებსაც <span className="font-display italic">ენდობი</span>
          </h2>
        </Reveal>
        <Reveal delay={100} className="max-w-sm text-[0.95rem] leading-relaxed text-brown/75">
          ჯავშნისას შეგიძლია აირჩიო კონკრეტული სპეციალისტი ან მოგვანდო შერჩევა — შენს მოთხოვნას ყველაზე შესაფერისი ოსტატი მიიღებს.
        </Reveal>
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
        {specialists.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 90} className={offsets[i]}>
            <figure>
              <div className="group relative aspect-[3/4] overflow-hidden bg-beige">
                <Image
                  src={p.image}
                  alt={`${p.name} — ${p.role}`}
                  fill
                  sizes="(min-width:1024px) 22vw, 46vw"
                  className="object-cover grayscale-[35%] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-4">
                <p className="font-serif text-[1.1rem] sm:text-[1.25rem]">{p.name}</p>
                <p className="mt-1 text-[0.85rem] text-brown/75">{p.role}</p>
                <p className="mt-3 flex items-baseline gap-2 border-t border-brown/15 pt-3 text-[0.8rem] text-taupe">
                  <span className="font-display text-[1.3rem] italic text-brown">{p.years}</span> წლის გამოცდილება
                </p>
                <p className="mt-1 hidden text-[0.8rem] text-taupe sm:block">{p.note}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
