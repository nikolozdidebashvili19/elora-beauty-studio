import { business, nav } from '@/lib/content'
import Reveal from './Reveal'

function Instagram(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Facebook(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...props}>
      <path d="M14 8.5V7c0-.8.6-1.5 1.5-1.5H17V2.5h-2.5C12 2.5 11 4.3 11 6.5v2H8.5v3H11v10h3v-10h2.6l.4-3H14z" />
    </svg>
  )
}

export default function Contact() {
  return (
    <>
      <section id="contact" className="bg-beige">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-32">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-5 text-taupe">კონტაქტი</p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.12]">
              გელით <span className="font-display italic">სტუდიაში</span>
            </h2>

            <dl className="mt-12 space-y-8 text-[1rem]">
              <div>
                <dt className="eyebrow text-[0.62rem] text-taupe">მისამართი</dt>
                <dd className="mt-2 font-serif text-[1.2rem]">{business.address}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.62rem] text-taupe">ტელეფონი</dt>
                <dd className="mt-2"><a href={business.phoneHref} className="font-display text-[1.6rem] hover:underline">{business.phone}</a></dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.62rem] text-taupe">ელფოსტა</dt>
                <dd className="mt-2"><a href={`mailto:${business.email}`} className="break-all hover:underline">{business.email}</a></dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.62rem] text-taupe">სამუშაო საათები</dt>
                <dd className="mt-3 space-y-2">
                  {business.hours.map((h) => (
                    <p key={h.days} className="flex max-w-xs justify-between border-b border-brown/15 pb-2">
                      <span>{h.days}</span><span className="font-display text-[1.15rem]">{h.time}</span>
                    </p>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.62rem] text-taupe">სოციალური ქსელები</dt>
                <dd className="mt-3 flex gap-3">
                  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram (სადემონსტრაციო ბმული)" className="flex h-11 w-11 items-center justify-center border border-brown/30 hover:bg-brown hover:text-cream"><Instagram width={18} /></a>
                  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook (სადემონსტრაციო ბმული)" className="flex h-11 w-11 items-center justify-center border border-brown/30 hover:bg-brown hover:text-cream"><Facebook width={18} /></a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="relative h-[380px] overflow-hidden bg-sand sm:h-[460px] lg:h-full lg:min-h-[560px]">
              <iframe
                title="ÉLORA BEAUTY STUDIO-ს მდებარეობა რუკაზე — თბილისი"
                src="https://www.openstreetmap.org/export/embed.html?bbox=44.7480%2C41.6880%2C44.8250%2C41.7250&layer=mapnik"
                className="absolute inset-0 h-full w-full grayscale-[60%] sepia-[18%]"
                loading="lazy"
              />
            </div>
            <a
              href="https://www.openstreetmap.org/search?query=Tbilisi#map=13/41.7151/44.7871"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-[0.85rem] text-taupe underline underline-offset-4 hover:text-brown"
            >
              რუკის გახსნა ახალ ფანჯარაში
            </a>
          </Reveal>
        </div>
      </section>

      <footer className="bg-ink text-cream/70">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-display text-[3.2rem] leading-none tracking-[0.18em] text-cream sm:text-[4.5rem]">ÉLORA</p>
              <p className="eyebrow mt-3 text-[0.62rem]">Beauty Studio · Tbilisi</p>
            </div>
            <nav aria-label="ქვედა ნავიგაცია">
              <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[0.9rem]">
                {nav.map((n) => (
                  <li key={n.href}><a href={n.href} className="hover:text-cream">{n.label}</a></li>
                ))}
                <li><a href="#booking" className="text-cream underline underline-offset-4">ჩაეწერე ვიზიტზე</a></li>
              </ul>
            </nav>
          </div>
          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-cream/15 pt-6 text-[0.78rem] text-cream/50 sm:flex-row">
            <p>© 2026 ÉLORA BEAUTY STUDIO. ყველა უფლება დაცულია.</p>
            <p>სადემონსტრაციო საიტი: სპეციალისტების სახელები, ფოტოები და საკონტაქტო ინფორმაცია ილუსტრაციულია.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
