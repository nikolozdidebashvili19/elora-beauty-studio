'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { AlertCircle, Check, Info, Mail, Phone } from 'lucide-react'
import { business, images, services, specialists } from '@/lib/content'
import { isGeorgianPhone, isPastDate, todayISO } from '@/lib/validation'

const empty = { name: '', phone: '', service: '', specialist: 'any', date: '', time: '' }

function slotsFor(dateISO) {
  if (!dateISO) return []
  const day = new Date(`${dateISO}T12:00:00`).getDay()
  const [open, close] = day === 0 ? [11, 17] : [10, 20] // last start one hour before closing
  const out = []
  for (let h = open; h <= close; h++) {
    out.push(`${String(h).padStart(2, '0')}:00`)
    if (h < close) out.push(`${String(h).padStart(2, '0')}:30`)
  }
  if (dateISO === todayISO()) {
    const now = new Date()
    const mins = now.getHours() * 60 + now.getMinutes() + 60
    return out.filter((t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3)) >= mins)
  }
  return out
}

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'გთხოვ, მიუთითე სახელი და გვარი.'
  if (!v.phone.trim()) e.phone = 'ტელეფონის ნომერი სავალდებულოა.'
  else if (!isGeorgianPhone(v.phone)) e.phone = 'მიუთითე ქართული მობილურის ნომერი, მაგ.: 555 12 34 56.'
  if (!v.service) e.service = 'აირჩიე მომსახურება.'
  if (!v.date) e.date = 'აირჩიე ვიზიტის თარიღი.'
  else if (isPastDate(v.date)) e.date = 'წარსული თარიღის არჩევა შეუძლებელია.'
  if (!v.time) e.time = 'აირჩიე სასურველი დრო.'
  return e
}

const field = 'w-full border-0 border-b border-brown/30 bg-transparent px-0 py-3 text-[1rem] text-ink placeholder:text-taupe/70 focus:border-brown focus:outline-none focus:ring-0'

export default function Booking() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState(false)
  const [result, setResult] = useState(null)
  const [minDate, setMinDate] = useState(undefined)

  useEffect(() => setMinDate(todayISO()), [])

  useEffect(() => {
    const onSelect = (e) => setValues((v) => ({ ...v, service: e.detail }))
    window.addEventListener('elora:select-service', onSelect)
    return () => window.removeEventListener('elora:select-service', onSelect)
  }, [])

  const slots = useMemo(() => slotsFor(values.date), [values.date])

  const set = (key) => (e) => {
    const next = { ...values, [key]: e.target.value }
    if (key === 'date') next.time = ''
    setValues(next)
    if (touched) setErrors(validate(next))
  }

  const submit = (e) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setResult(null)
      document.getElementById(`b-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setResult({ ...values })
  }

  const serviceName = (id) => services.find((s) => s.id === id)?.name ?? ''
  const specialistName = (id) => (id === 'any' ? 'ნებისმიერი თავისუფალი სპეციალისტი' : specialists.find((s) => s.id === id)?.name ?? '')

  const mailto = result
    ? `mailto:${business.email}?subject=${encodeURIComponent('ვიზიტის მოთხოვნა — ' + serviceName(result.service))}&body=${encodeURIComponent(
        `სახელი: ${result.name}\nტელეფონი: ${result.phone}\nმომსახურება: ${serviceName(result.service)}\nსპეციალისტი: ${specialistName(result.specialist)}\nთარიღი: ${result.date}\nდრო: ${result.time}`
      )}`
    : '#'

  const errorCount = Object.keys(errors).length

  return (
    <section id="booking" className="bg-cream">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
        <div className="relative hidden min-h-[640px] lg:col-span-5 lg:block">
          <Image src={images.booking} alt="სალონში თმის დაბანის მზრუნველი პროცედურა" fill sizes="40vw" className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-10 pt-32 text-cream">
            <p className="font-serif text-[1.45rem] leading-snug">„საუკეთესო ვიზიტი ის არის, რომლის დროსაც საათზე არ იყურები.“</p>
          </div>
        </div>

        <div className="px-5 py-24 sm:px-8 lg:col-span-7 lg:px-16 lg:py-32 xl:px-24">
          <p className="eyebrow mb-5 text-taupe">ონლაინ ჯავშანი</p>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.12]">
            ჩაეწერე <span className="font-display italic">ვიზიტზე</span>
          </h2>

          <p className="mt-6 flex gap-3 border-l-2 border-sand bg-beige/60 px-4 py-3 text-[0.88rem] leading-relaxed text-brown/85">
            <Info size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              ეს სადემონსტრაციო ფორმაა: ის ამოწმებს მონაცემებს, მაგრამ ჯავშანს ავტომატურად არ ქმნის და არსად აგზავნის. დადასტურების შემდეგ შეგიძლია
              მოთხოვნა ელფოსტით გამოგვიგზავნო ან დაგვირეკო.
            </span>
          </p>

          <form noValidate onSubmit={submit} className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2" aria-describedby={errorCount ? 'b-summary' : undefined}>
            <Field id="b-name" label="სახელი და გვარი" error={errors.name}>
              <input id="b-name" type="text" autoComplete="name" placeholder="მაგ.: ნინო გიორგაძე" value={values.name} onChange={set('name')} className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'b-name-err' : undefined} />
            </Field>
            <Field id="b-phone" label="ტელეფონი" error={errors.phone}>
              <input id="b-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+995 5__ __ __ __" value={values.phone} onChange={set('phone')} className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'b-phone-err' : undefined} />
            </Field>
            <Field id="b-service" label="მომსახურება" error={errors.service}>
              <select id="b-service" value={values.service} onChange={set('service')} className={field} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'b-service-err' : undefined}>
                <option value="">აირჩიე მომსახურება</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>{s.name} — {s.price} ₾-დან</option>
                ))}
              </select>
            </Field>
            <Field id="b-specialist" label="სპეციალისტი">
              <select id="b-specialist" value={values.specialist} onChange={set('specialist')} className={field}>
                <option value="any">ნებისმიერი თავისუფალი</option>
                {specialists.map((s) => (
                  <option key={s.id} value={s.id}>{s.name} — {s.role}</option>
                ))}
              </select>
            </Field>
            <Field id="b-date" label="თარიღი" error={errors.date}>
              <input id="b-date" type="date" min={minDate} value={values.date} onChange={set('date')} className={field} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'b-date-err' : undefined} />
            </Field>
            <Field id="b-time" label="დრო" error={errors.time}>
              <select id="b-time" value={values.time} onChange={set('time')} disabled={!values.date || slots.length === 0} className={`${field} disabled:opacity-50`} aria-invalid={!!errors.time} aria-describedby={errors.time ? 'b-time-err' : undefined}>
                <option value="">{!values.date ? 'ჯერ აირჩიე თარიღი' : slots.length ? 'აირჩიე დრო' : 'დღეს თავისუფალი დრო აღარ არის'}</option>
                {slots.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </Field>

            <div className="sm:col-span-2">
              {errorCount > 0 && (
                <p id="b-summary" role="alert" className="mb-5 flex items-center gap-2 text-[0.9rem] text-[#9a3b2e]">
                  <AlertCircle size={17} strokeWidth={1.6} aria-hidden="true" /> გთხოვ, შეასწორე მონიშნული ველები ({errorCount}).
                </p>
              )}
              <button type="submit" className="w-full bg-brown px-10 py-4 text-[0.95rem] text-cream transition-colors duration-300 hover:bg-ink sm:w-auto">
                დაჯავშნე ვიზიტი
              </button>
            </div>
          </form>

          {result && (
            <div role="status" className="mt-10 border border-brown/25 bg-beige/50 p-6 sm:p-8">
              <p className="flex items-center gap-2 font-serif text-[1.25rem]">
                <Check size={20} strokeWidth={1.6} aria-hidden="true" /> მონაცემები სწორად არის შევსებული
              </p>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-brown/85">
                {result.name}, შენი მოთხოვნა — <strong className="font-medium">{serviceName(result.service)}</strong>, {result.date}, {result.time} ({specialistName(result.specialist)}).
                <br />
                ჯავშანი ჯერ <strong className="font-medium">არ არის შექმნილი</strong>: საიტი სადემონსტრაციოა და მონაცემებს არ ინახავს. დასადასტურებლად გამოგვიგზავნე მოთხოვნა ან დაგვირეკე.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={mailto} className="inline-flex items-center justify-center gap-2 bg-brown px-6 py-3 text-[0.9rem] text-cream hover:bg-ink">
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" /> გაგზავნე ელფოსტით
                </a>
                <a href={business.phoneHref} className="inline-flex items-center justify-center gap-2 border border-brown/40 px-6 py-3 text-[0.9rem] hover:border-brown">
                  <Phone size={16} strokeWidth={1.5} aria-hidden="true" /> {business.phone}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow block text-[0.64rem] text-taupe">{label}</label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-2 text-[0.82rem] text-[#9a3b2e]">{error}</p>
      )}
    </div>
  )
}
