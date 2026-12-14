import Image from 'next/image'
import { images } from '@/lib/content'
import Reveal from './Reveal'

const principles = [
  { title: 'საუბრით ვიწყებთ', text: 'ყოველი ვიზიტი მოკლე კონსულტაციით იწყება — ჯერ გისმენთ, შემდეგ ვთავაზობთ.' },
  { title: 'ევროპული პროდუქცია', text: 'ვმუშაობთ პროფესიონალური ხაზის საღებავებითა და მოვლის საშუალებებით.' },
  { title: 'სისუფთავე უკომპრომისოდ', text: 'ინსტრუმენტები სტერილდება ყოველი კლიენტის შემდეგ, ერთჯერადი მასალა — მხოლოდ ერთხელ.' },
]

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-beige">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-36">
        <div className="relative lg:col-span-6">
          <Reveal className="relative aspect-[4/5] w-[88%] overflow-hidden bg-sand sm:w-[80%]">
            <Image
              src={images.about}
              alt="ÉLORA-ს სალონის მონოქრომული ინტერიერი სარკეებითა და სავარძლებით"
              fill
              sizes="(min-width:1024px) 40vw, 85vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={200} className="absolute bottom-[-2.5rem] right-0 aspect-square w-[46%] overflow-hidden border-[10px] border-beige bg-sand sm:w-[40%]">
            <Image
              src={images.aboutDetail}
              alt="მოვლის საშუალებები, პირსახოცი და ყვავილები"
              fill
              sizes="(min-width:1024px) 20vw, 45vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
          <Reveal>
            <p className="eyebrow mb-5 text-taupe">ჩვენ შესახებ</p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.3rem)] font-light leading-[1.12]">
              ადგილი, სადაც დრო <span className="font-display italic">შენთვის</span> ჩერდება.
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-8 space-y-5 text-[1rem] leading-[1.85] text-brown/85">
            <p>
              ÉLORA შეიქმნა მათთვის, ვისთვისაც სილამაზე ყოველდღიური რიტუალია და არა ჩქარი პროცედურა. ჩვენს სალონში
              არაფერი ხდება ნაჩქარევად: ყურადღება ეთმობა ფორმას, ფერს, შეხებას და იმ წუთებს, როცა უბრალოდ ისვენებ.
            </p>
            <p>
              ჩვენი გუნდი რეგულარულად გადის ტრენინგებს და ითვალისწინებს ევროპულ ტენდენციებს, თუმცა საბოლოო გადაწყვეტილება
              ყოველთვის შენზეა მორგებული — შენს სახეზე, ხასიათსა და ცხოვრების რიტმზე.
            </p>
          </Reveal>

          <dl className="mt-14 divide-y divide-brown/20 border-y border-brown/20">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={150 + i * 80} className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-serif text-[1.05rem]">{p.title}</dt>
                <dd className="text-[0.93rem] leading-relaxed text-brown/75">{p.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
