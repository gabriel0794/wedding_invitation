import { useEffect, useState, type FormEvent } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'

const entrance: Variants = {
  hidden: { opacity: 0, y: 34, scale: 0.94 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 115, damping: 15, mass: 0.85 } },
}

const invitationSequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.16 } },
}
const stillSequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0, delayChildren: 0 } },
}
const stillEntrance: Variants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0, transition: { duration: 0 } },
}

const weddingDate = new Date('2027-01-15T00:00:00')
const venueAddress = 'Rich Manor Pension House FJJX+R93, Corrales Ave, Cagayan De Oro City, Misamis Oriental'
const specialGuestsApiUrl = 'https://script.google.com/macros/s/AKfycbwxVjeUbir7SLQC5SINU6Ahr4ia9ASi9r6jC2aIoUW2iabGIZNf2E7OEUejNrgWO_o5/exec'
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueAddress)}`
const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Wedding of Joanna & Gabby')}&dates=20270115%2F20270116&location=${encodeURIComponent(venueAddress)}&details=${encodeURIComponent('Wedding celebration of Joanna and Gabby.')}`
const principalSponsors = [
  ['Ptr. David Mark Pestaño', 'Roxanne Sarah Pestaño'], ['Aron Montalan', 'Kathleen Montalan'],
  ['Nino Mana-ay', 'Jerica Hayo'], ['Dr. Randy Barro', 'Gretchen Barro'],
  ['Narciso Bagongon', 'Myrna Bagongon'], ['Generose Narvaza', 'Angelina Barro'],
  ['Ptr. Anthonio Lacar', 'Min. Suzarie E. Lacar'], ['Sarmelito Salicubay', 'Charmy Fe Salicubay'],
  ['Arnold Edusma', 'Arlyn Edusma'], ['Ptr. Apolinar Israel Jr', 'Eleanor Israel'],
  ['Giovani Saloma', 'Kathyrine Saloma'], ['Darwin Doble', 'Charlin Doble'],
  ['Rammi Barro', 'Maricel Barro'], ['Jorge Lumagod', 'Rowena Lumagod'],
  ['Ronald Roxas', 'Adelin Roxas'], ['Emmanuel Macaranas', 'Evangeline Macaranas'],
]
const bridesmaids = [
  'Kezhia Nicole M. Lacar', 'PRINCESS anne M. marban', 'Xena P. Doble',
  'Daniel Grace E. Mirabel', 'ZYBEL c. Doble', 'Rhonalyn Kaye L. Roxas',
]
const groomsmen = [
  'Elje M. Paculba', 'Reymond A. Ranque', 'Paul Joseph B. Baanan',
  'Iñigo V. Doble', 'Jomar E. Doble', 'Jason Venz E. Doble',
]
const ringBearers = ['Gamaliel David Pestano']
const bibleBearer=['Zedekiah Zion Pestano']
const coinBearer= ['Zhed Doble']
const flowerGirls = ['Zafirah Zoey Doble', 'Hannah Elisha L. Lira', 'Zoey Gail Pimentel']

function getTimeLeft() {
  const totalSeconds = Math.max(0, Math.floor((weddingDate.getTime() - Date.now()) / 1000))
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  }
}

function Flower({ className = '', reducedMotion = false }: { className?: string; reducedMotion?: boolean }) {
  return (
    <motion.svg className={`pointer-events-none absolute z-[-1] h-auto w-[min(42vw,340px)] text-[#9fddea] opacity-[.42] ${className}`} viewBox="0 0 320 300" aria-hidden="true"
      initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : 1.5, ease: 'easeOut' }}>
      <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 287C68 229 77 166 103 99 120 56 144 26 187 8M75 210c-36-15-50-43-58-77 29 8 48 25 58 77Zm23-66c-34-8-55-29-67-58 30 2 54 17 67 58Zm21-56c-20-24-26-50-20-78 23 17 33 42 20 78Zm20-30c-4-24 2-42 20-58 10 22 5 43-20 58Zm-48 162c-34 1-56-13-74-41 29-5 55 7 74 41Zm47-87c-30-2-52-17-68-46 29-2 54 12 68 46Zm21-52c-24-17-34-40-32-70 25 13 39 35 32 70Z" />
        <path d="M11 133c25 20 46 48 62 82M52 86c25 23 45 48 62 75M99 65c16 27 27 52 38 81M142 31c7 27 11 55 10 82M47 253c37-23 69-53 98-91M70 219c-22 0-39 7-52 23 21 10 40 4 52-23Z" />
        <path d="M182 121c-24-3-43-17-56-42 25-3 45 10 56 42Zm19-41c-18-15-25-35-21-59 20 12 29 32 21 59Zm-1 4c14-18 34-27 59-25-12 21-31 31-59 25Zm-16 38c20-13 42-14 66-3-18 17-39 20-66 3Z" />
        <path d="M219 112c10 15 19 28 29 39M208 122c13 20 28 36 46 48M248 153c16-4 28 1 39 13-14 8-28 3-39-13Z" />
        <g transform="translate(105 115)">
          <path d="M0-32C8-24 10-14 0-7c-10-7-8-17 0-25Zm29-12c3 12-1 21-13 23-6-11-1-19 13-23Zm25 22c-5 11-14 16-25 9 0-13 9-18 25-9Zm-1 29C41 4 31 2 29-11c10-8 19-4 24 15ZM28 33C16 27 12 17 20 7c13 2 17 11 8 26ZM0 38c-8-10-8-20 2-28 11 7 11 17-2 28Zm-28-5c-2-13 3-22 16-23 6 12 0 20-16 23Zm-24-24c6-11 16-15 27-7-1 13-10 17-27 7Zm1-29c13 0 21 7 21 20-12 5-20-2-21-20Zm25-20c11 7 14 17 6 27-13-2-16-11-6-27Z" />
          <circle r="8" /><circle r="3" />
        </g>
        <path d="M273 204c-10-17-7-31 8-43 12 17 9 32-8 43Zm-13 13c-21 1-32-9-34-28 21 0 32 9 34 28Zm25-1c12-15 26-17 43-7-12 17-27 20-43 7Zm-17 27c-19-9-24-23-16-41 18 11 23 24 16 41Zm20 0c15-12 30-10 43 5-17 13-31 11-43-5Z" />
      </g>
    </motion.svg>
  )
}

function App() {
  const reducedMotion = useReducedMotion()
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)
  const [paymentQr, setPaymentQr] = useState<'gcash' | 'maribank' | 'gotyme' | null>(null)
  const [rsvpName, setRsvpName] = useState('')
  const [rsvpSheet, setRsvpSheet] = useState<'special' | 'guest' | null>(null)
  const [rsvpError, setRsvpError] = useState('')
  const [rsvpStep, setRsvpStep] = useState<'name' | 'choice' | 'submitted'>('name')
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false)
  const [showRsvpConfirmation, setShowRsvpConfirmation] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1_000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!paymentQr) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPaymentQr(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [paymentQr])

  async function checkRsvpName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = rsvpName.trim()
    if (!name || rsvpSubmitting) return

    setRsvpSubmitting(true)
    setRsvpError('')

    try {
      const lookupGuest = async (sheet: 'special' | 'guest') => {
        const response = await fetch(`${specialGuestsApiUrl}?action=guest&sheet=${sheet}&name=${encodeURIComponent(name)}`)
        const result = await response.json() as { ok?: boolean; found?: boolean; sheetName?: string; error?: string }
        if (!response.ok || !result.ok) {
          throw new Error(result.error || 'We could not check your name. Please try again.')
        }
        return { ...result, sheetName: result.sheetName || (sheet === 'guest' ? 'Guests' : 'Sheet1') }
      }

      const specialGuest = await lookupGuest('special')
      const result = specialGuest.found ? specialGuest : await lookupGuest('guest')

      if (!result.found) {
        throw new Error(result.error || 'Your name is not on the guest list.')
      }

      setRsvpSheet(result.sheetName === 'Guests' ? 'guest' : 'special')
      setRsvpStep('choice')
    } catch (error) {
      setRsvpError(error instanceof Error ? error.message : 'We could not check your name. Please try again.')
    } finally {
      setRsvpSubmitting(false)
    }
  }

  async function submitRsvp(status: 'Attending' | 'Not Attending') {
    const name = rsvpName.trim()
    if (!name || rsvpSubmitting) return

    setRsvpSubmitting(true)
    setRsvpError('')

    try {
      const response = await fetch(specialGuestsApiUrl, {
        method: 'POST',
        // text/plain keeps this request simple so Apps Script does not need an OPTIONS preflight.
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ name, status, partySize: 1, sheet: rsvpSheet }),
      })
      const result = await response.json() as { ok?: boolean; error?: string }

      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'We could not save your RSVP.')
      }

      setRsvpStep('submitted')
      setShowRsvpConfirmation(true)
    } catch (error) {
      setRsvpError(error instanceof Error ? error.message : 'We could not save your RSVP. Please try again.')
    } finally {
      setRsvpSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-ivory">
      <motion.section className="relative isolate flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-[clamp(4rem,10vh,7rem)] text-center max-[520px]:px-[1.15rem] max-[520px]:py-16 max-[360px]:px-[.8rem]" aria-label="Wedding invitation"
        variants={reducedMotion ? stillSequence : invitationSequence} initial={reducedMotion ? false : 'hidden'} animate="visible">
        <Flower className="left-[-7rem] top-[-3.5rem] w-[min(54vw,440px)] rotate-[-14deg] opacity-40 max-[520px]:left-[-4.5rem] max-[520px]:top-[-1.5rem] max-[520px]:w-[min(62vw,285px)] max-[520px]:opacity-[.34]" reducedMotion={Boolean(reducedMotion)} />
        <Flower className="right-[-3rem] top-[17%] w-[min(23vw,185px)] rotate-[26deg] opacity-50 max-[520px]:right-[-2rem] max-[520px]:top-[23%] max-[520px]:w-[min(25vw,115px)] max-[520px]:opacity-[.42]" reducedMotion={Boolean(reducedMotion)} />
        <Flower className="bottom-[-4.5rem] right-[-6rem] w-[min(52vw,420px)] rotate-[174deg] opacity-[.48] max-[520px]:right-[-3.5rem] max-[520px]:bottom-[-2rem] max-[520px]:w-[min(58vw,265px)] max-[520px]:opacity-40" reducedMotion={Boolean(reducedMotion)} />
        <Flower className="bottom-[20%] left-[-3.5rem] w-[min(21vw,170px)] rotate-[190deg] opacity-50 max-[520px]:bottom-[21%] max-[520px]:left-[-2.25rem] max-[520px]:w-[min(22vw,100px)] max-[520px]:opacity-[.42]" reducedMotion={Boolean(reducedMotion)} />
        <motion.p className="mb-[clamp(1.5rem,5vh,3rem)] text-[clamp(.9rem,2vw,1.15rem)] font-normal uppercase leading-[1.45] tracking-[.24em] text-[#50686a] max-[520px]:mb-[clamp(1rem,4svh,1.5rem)] max-[520px]:text-[.8rem]" variants={reducedMotion ? stillEntrance : entrance}>Save the date</motion.p>
        <motion.h1 className="m-0 flex flex-col items-center gap-[.02em] font-[Allura,cursive] text-[clamp(4.5rem,12vw,7.5rem)] font-normal leading-[.82] tracking-[-.065em] text-ink max-[520px]:text-[clamp(4.25rem,20vw,6rem)]" variants={reducedMotion ? stillEntrance : entrance}>
          <span>Joanna</span><small className="my-[.09em] font-serif text-[.34em] font-normal italic leading-none">&amp;</small><span>Gabby</span>
        </motion.h1>
        <motion.p className="mt-[clamp(1.5rem,4vh,2.25rem)] font-serif text-[clamp(1rem,2.5vw,1.3rem)] font-light italic text-[#789092] max-[520px]:mt-5 max-[520px]:text-base" variants={reducedMotion ? stillEntrance : entrance}>We're getting Married!</motion.p>
        <motion.p className="my-0 mt-[clamp(2rem,6vh,3rem)] flex flex-col items-center gap-[clamp(.9rem,2.5vh,1.4rem)] text-[clamp(1rem,2.2vw,1.3rem)] uppercase tracking-[.2em] text-[#50686a] before:h-px before:w-[min(13rem,58vw)] before:bg-[linear-gradient(90deg,transparent,#9fddea_18%,#9fddea_82%,transparent)] after:h-px after:w-[min(13rem,58vw)] after:bg-[linear-gradient(90deg,transparent,#9fddea_18%,#9fddea_82%,transparent)] max-[520px]:mt-6 max-[520px]:gap-4 max-[520px]:text-[.95rem]" variants={reducedMotion ? stillEntrance : entrance}>January 15, 2027</motion.p>
        <motion.button
          className="mt-[clamp(2rem,6vh,3.5rem)] inline-flex cursor-pointer items-center justify-center gap-3 rounded-[15px] border border-accent bg-[#8ed5e5] px-6 py-[.95rem] text-center text-[.78rem] uppercase tracking-[.12em] text-white shadow-[0_5px_14px_rgb(76_157_174_/_16%)] transition hover:-translate-y-0.5 hover:bg-[#79c9da] hover:shadow-[0_8px_18px_rgb(76_157_174_/_23%)] focus-visible:outline-2 focus-visible:outline-[#68afbf] focus-visible:outline-offset-4 max-[520px]:mt-[clamp(1.5rem,5svh,2.25rem)] max-[520px]:px-[1.15rem] max-[520px]:py-[.85rem] max-[520px]:text-[.7rem]"
          type="button"
          variants={reducedMotion ? stillEntrance : entrance}
          onClick={() => document.getElementById('rsvp-here')?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          })}
        >
          <span>Respond to the invitation</span>
          <svg className="h-[.8rem] w-[.8rem] fill-none stroke-current stroke-[1.5]" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
        </motion.button>
        <motion.p className="mt-4 max-w-[min(90vw,28rem)] font-serif text-[clamp(.9rem,2vw,1.05rem)] italic text-[#789092] max-[520px]:mt-3 max-[520px]:text-[.85rem]" variants={reducedMotion ? stillEntrance : entrance}>
          Please scroll down to see the full details of our wedding
        </motion.p>
      </motion.section>
      <motion.section className="flex flex-col items-center justify-center gap-[clamp(1.25rem,4vh,2.25rem)] bg-[#f0fafc] px-6 py-[clamp(3rem,8vh,5rem)] text-center text-ink max-[520px]:gap-6 max-[520px]:px-[.8rem] max-[520px]:py-12" aria-label="Countdown to the wedding"
        initial={reducedMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
        <motion.p className="m-0 font-serif text-[clamp(1.2rem,3vw,1.8rem)] font-normal italic text-[#617b7e]" variants={reducedMotion ? stillEntrance : entrance}>Counting down to our day</motion.p>
        <motion.svg className="h-auto w-[clamp(2.5rem,7vw,3.5rem)] fill-none stroke-[#8bcfdd] stroke-[1.5]" viewBox="0 0 48 48" role="img" aria-label="Hourglass" variants={reducedMotion ? stillEntrance : entrance}>
          <path d="M14 6h20M14 42h20M17 7c0 8 2 11 7 17-5 6-7 9-7 17m14-34c0 8-2 11-7 17 5 6 7 9 7 17" />
          <path d="M20 12h8M20 36h8M21 32h6l-3-4-3 4Z" />
        </motion.svg>
        <div className="flex w-full max-w-[760px] justify-center gap-[clamp(1.5rem,7vw,4rem)] max-[520px]:gap-[clamp(.6rem,3vw,1rem)]">
          {([
            ['days', timeLeft.days],
            ['hours', String(timeLeft.hours).padStart(2, '0')],
            ['minutes', String(timeLeft.minutes).padStart(2, '0')],
            ['seconds', String(timeLeft.seconds).padStart(2, '0')],
          ] as const).map(([label, value]) => (
            <motion.div className="flex min-w-16 flex-col items-center gap-[.65rem] max-[520px]:min-w-0 max-[520px]:flex-1 max-[520px]:gap-2" key={label} variants={reducedMotion ? stillEntrance : entrance}>
              <strong className="font-serif text-[clamp(2rem,7vw,4rem)] font-normal leading-none tabular-nums text-ink max-[520px]:text-[clamp(1.55rem,8vw,2.25rem)]">{value}</strong><span className="text-[clamp(.6rem,1.8vw,.8rem)] uppercase tracking-[.15em] text-[#75aeb8] max-[520px]:text-[clamp(.48rem,2.4vw,.62rem)] max-[520px]:tracking-[.08em]">{label}</span>
            </motion.div>
          ))}
        </div>
        <motion.svg
          className="h-auto w-[clamp(15rem,65vw,24rem)] text-[#8bcfdd] opacity-75"
          viewBox="0 0 220 205"
          role="img"
          aria-label="Calendar for January 15, 2027"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <text x="110" y="35" fill="#617b7e" textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" letterSpacing="3">JANUARY 2027</text>
          <g fill="#75aeb8" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8" letterSpacing="1">
            <text x="35" y="65">SUN</text><text x="60" y="65">MON</text><text x="85" y="65">TUE</text><text x="110" y="65">WED</text><text x="135" y="65">THU</text><text x="160" y="65">FRI</text><text x="185" y="65">SAT</text>
          </g>
          <g fill="#617b7e" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10">
            <text x="160" y="86">1</text><text x="185" y="86">2</text>
            <text x="35" y="107">3</text><text x="60" y="107">4</text><text x="85" y="107">5</text><text x="110" y="107">6</text><text x="135" y="107">7</text><text x="160" y="107">8</text><text x="185" y="107">9</text>
            <text x="35" y="128">10</text><text x="60" y="128">11</text><text x="85" y="128">12</text><text x="110" y="128">13</text><text x="135" y="128">14</text><text x="160" y="128">15</text><text x="185" y="128">16</text>
            <text x="35" y="149">17</text><text x="60" y="149">18</text><text x="85" y="149">19</text><text x="110" y="149">20</text><text x="135" y="149">21</text><text x="160" y="149">22</text><text x="185" y="149">23</text>
            <text x="35" y="170">24</text><text x="60" y="170">25</text><text x="85" y="170">26</text><text x="110" y="170">27</text><text x="135" y="170">28</text><text x="160" y="170">29</text><text x="185" y="170">30</text>
          </g>
          <text x="35" y="191" fill="#617b7e" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10">31</text>
          <circle cx="160" cy="124" r="12" fill="none" stroke="#8bcfdd" strokeWidth="2" />
        </motion.svg>
        <motion.a
          className="inline-flex items-center justify-center rounded-[10px] border border-[#8bcfdd] bg-transparent px-5 py-2 text-[.7rem] font-medium uppercase tracking-[.12em] text-[#648f96] no-underline transition hover:-translate-y-px hover:border-[#69b6c7] hover:bg-[rgb(234_248_251_/_55%)] focus-visible:outline-2 focus-visible:outline-[#68afbf] focus-visible:outline-offset-4"
          href={calendarUrl}
          target="_blank"
          rel="noreferrer"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          Add to Calendar
        </motion.a>
      </motion.section>
      <motion.section className="relative isolate flex flex-col items-center gap-4 overflow-hidden bg-ivory px-6 py-[clamp(3.5rem,9vh,6rem)] text-center text-ink max-[520px]:gap-[.85rem] max-[520px]:px-4 max-[520px]:py-12" aria-labelledby="venue-title"
        initial={reducedMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <Flower className="left-[-5rem] top-[-4rem] w-[min(34vw,270px)] opacity-[.18] max-[520px]:left-[-3.5rem] max-[520px]:top-[-2.5rem] max-[520px]:w-[min(42vw,190px)]" reducedMotion={Boolean(reducedMotion)} />
        <Flower className="right-[-5rem] bottom-[-4rem] w-[min(34vw,270px)] opacity-[.18] max-[520px]:right-[-3.5rem] max-[520px]:bottom-[-2.5rem] max-[520px]:w-[min(42vw,190px)]" reducedMotion={Boolean(reducedMotion)} />
        <motion.div className="mb-5 text-center" variants={reducedMotion ? stillEntrance : entrance}>
          <h2 className="m-0 text-[clamp(.70rem,2.5vw,1.35rem)] font-normal uppercase tracking-[.25em] text-[#50686a]">The Wedding Day</h2>
          <p className="m-1 font-[Allura,cursive] text-[clamp(1.7rem,5vw,2.5rem)] leading-none text-[#789092]">Ceremony &amp; Reception</p>
        </motion.div>
        <motion.article className="w-full max-w-[29rem] rotate-0 overflow-hidden rounded-[3px] bg-white p-3 pb-6 text-center shadow-[0_16px_35px_rgb(53_75_77_/_18%),0_3px_8px_rgb(53_75_77_/_10%)] max-[520px]:p-2 max-[520px]:pb-5" aria-label="Ceremony venue details" variants={reducedMotion ? stillEntrance : entrance}>
          <img className="mx-auto block aspect-[4/3] w-[94%] rotate-[-1deg] object-cover" src="/images/rich-manor.png" alt="Rich Manor Pension House sign in Cagayan de Oro City" />
          <div className="px-3 pt-6 text-[#50686a] max-[520px]:px-2 max-[520px]:pt-5">
            <h2 className="m-0 font-serif text-[1.15rem] font-normal uppercase tracking-[.25em] text-[#354b4d]" id="venue-title">Ceremony</h2>
            <address className="mt-4 text-[.9rem] not-italic leading-[1.65] text-[#617b7e]">
              Rich Manor Pension House<br />FJJX+R93, Corrales Ave,<br />Cagayan De Oro City, Misamis Oriental
            </address>
            <p className="mt-3 text-[.78rem] uppercase tracking-[.1em] text-[#648f96]">2:30 PM - Ceremony Begins Promptly</p>
            <div className="mx-auto my-5 h-px w-24 bg-[#a0e0ef]" aria-hidden="true" />
            <p className="m-0 font-serif text-[.95rem] italic leading-[1.6] text-[#617b7e]">
              Kindly arrive by 2:00 PM so you have plenty of time to park, find your seats, and get settled before we say &quot;I do&quot;
            </p>
            <a className="mt-6 inline-flex items-center gap-2 text-[.72rem] font-medium uppercase tracking-[.12em] text-[#648f96] no-underline transition hover:text-[#354b4d] focus-visible:outline-2 focus-visible:outline-[#68afbf] focus-visible:outline-offset-4" href={mapsUrl} target="_blank" rel="noreferrer">
              <svg className="h-5 w-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              View on Maps
            </a>
          </div>
        </motion.article>
      </motion.section>
      <motion.section
        className="flex flex-col items-center bg-[#f0fafc] px-6 py-[clamp(4rem,9vh,6rem)] text-center text-ink max-[520px]:px-5 max-[520px]:py-12"
        aria-labelledby="schedule-title"
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h2
          className="m-0 text-[clamp(1.15rem,2.8vw,1.5rem)] font-normal uppercase tracking-[.28em] text-[#50686a]"
          id="schedule-title"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          Schedule
        </motion.h2>
        <motion.div
          className="relative mt-12 grid w-full max-w-[56rem] grid-cols-4 gap-3 max-[520px]:mt-9 max-[520px]:gap-1"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <div className="absolute left-[12.5%] right-[12.5%] top-[.45rem] h-px bg-[#b9dfe6]" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-center gap-3 text-center max-[520px]:gap-2">
            <span className="h-2.5 w-2.5 rounded-full border border-[#8bcfdd] bg-[#f0fafc]" />
            <time className="font-serif text-[1rem] text-[#648f96] max-[520px]:text-[.75rem]">2:30 PM</time>
            <span className="text-[.78rem] uppercase tracking-[.08em] text-[#50686a] max-[520px]:text-[.58rem] max-[520px]:tracking-[.04em]">Arrival & Preparation</span>
          </div>
          <div className="relative z-10 flex flex-col items-center gap-3 text-center max-[520px]:gap-2">
            <span className="h-2.5 w-2.5 rounded-full border border-[#8bcfdd] bg-[#f0fafc]" />
            <time className="font-serif text-[1rem] text-[#648f96] max-[520px]:text-[.75rem]">3:00 PM</time>
            <span className="text-[.78rem] uppercase tracking-[.08em] text-[#50686a] max-[520px]:text-[.58rem] max-[520px]:tracking-[.04em]">Ceremony starts</span>
          </div>
          <div className="relative z-10 flex flex-col items-center gap-3 text-center max-[520px]:gap-2">
            <span className="h-2.5 w-2.5 rounded-full border border-[#8bcfdd] bg-[#f0fafc]" />
            <time className="font-serif text-[1rem] text-[#648f96] max-[520px]:text-[.75rem]">4:00 PM</time>
            <span className="text-[.78rem] uppercase tracking-[.08em] text-[#50686a] max-[520px]:text-[.58rem] max-[520px]:tracking-[.04em]">Reception starts</span>
          </div>
          <div className="relative z-10 flex flex-col items-center gap-3 text-center max-[520px]:gap-2">
            <span className="h-2.5 w-2.5 rounded-full border border-[#8bcfdd] bg-[#f0fafc]" />
            <time className="font-serif text-[1rem] text-[#648f96] max-[520px]:text-[.75rem]">7:00 PM</time>
            <span className="text-[.78rem] uppercase tracking-[.08em] text-[#50686a] max-[520px]:text-[.58rem] max-[520px]:tracking-[.04em]">End</span>
          </div>
        </motion.div>
      </motion.section>
      <motion.section
        className="flex flex-col items-center overflow-hidden bg-ivory px-6 py-[clamp(4rem,9vh,6rem)] text-center text-ink max-[520px]:px-5 max-[520px]:py-12"
        aria-labelledby="dress-code-title"
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h2
          className="m-0 text-[clamp(1.15rem,2.8vw,1.5rem)] font-normal uppercase tracking-[.28em] text-[#50686a]"
          id="dress-code-title"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          Dress Code
        </motion.h2>
        <motion.p
          className="mt-3 max-w-[30rem] font-serif text-[clamp(1rem,2.5vw,1.25rem)] italic text-[#789092]"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          Come dressed in your favorite shade of blue
        </motion.p>
        <motion.img
          className="mt-4 h-auto w-[min(88vw,31rem)] object-contain max-[520px]:mt-2"
          src="/images/chibi-blue-wedding-couple.png"
          alt="Illustration of a couple dressed in blue wedding attire"
          variants={reducedMotion ? stillEntrance : entrance}
        />
        <motion.div
          className="mt-2 grid w-full max-w-[38rem] grid-cols-4 gap-4 max-[520px]:gap-2"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <div className="flex flex-col items-center gap-2 max-[520px]:gap-1">
            <span className="h-14 w-14 rounded-full bg-[#b0d7e8] shadow-[0_4px_12px_rgb(53_75_77_/_12%)] max-[520px]:h-11 max-[520px]:w-11" aria-label="Powder Blue, #B0D7E8" />
            <span className="text-[.68rem] uppercase tracking-[.08em] text-[#648f96] max-[520px]:text-[.52rem]">Powder Blue</span>
            <span className="font-mono text-[.6rem] text-[#789092] max-[520px]:text-[.48rem]">#B0D7E8</span>
          </div>
          <div className="flex flex-col items-center gap-2 max-[520px]:gap-1">
            <span className="h-14 w-14 rounded-full bg-[#c6e2f5] shadow-[0_4px_12px_rgb(53_75_77_/_12%)] max-[520px]:h-11 max-[520px]:w-11" aria-label="Baby Blue, #C6E2F5" />
            <span className="text-[.68rem] uppercase tracking-[.08em] text-[#648f96] max-[520px]:text-[.52rem]">Baby Blue</span>
            <span className="font-mono text-[.6rem] text-[#789092] max-[520px]:text-[.48rem]">#C6E2F5</span>
          </div>
          <div className="flex flex-col items-center gap-2 max-[520px]:gap-1">
            <span className="h-14 w-14 rounded-full bg-[#dceff7] shadow-[0_4px_12px_rgb(53_75_77_/_12%)] max-[520px]:h-11 max-[520px]:w-11" aria-label="Misty Blue, #DCEFF7" />
            <span className="text-[.68rem] uppercase tracking-[.08em] text-[#648f96] max-[520px]:text-[.52rem]">Misty Blue</span>
            <span className="font-mono text-[.6rem] text-[#789092] max-[520px]:text-[.48rem]">#DCEFF7</span>
          </div>
          <div className="flex flex-col items-center gap-2 max-[520px]:gap-1">
            <span className="h-14 w-14 rounded-full bg-[#a8cde3] shadow-[0_4px_12px_rgb(53_75_77_/_12%)] max-[520px]:h-11 max-[520px]:w-11" aria-label="Sky Blue, #A8CDE3" />
            <span className="text-[.68rem] uppercase tracking-[.08em] text-[#648f96] max-[520px]:text-[.52rem]">Sky Blue</span>
            <span className="font-mono text-[.6rem] text-[#789092] max-[520px]:text-[.48rem]">#A8CDE3</span>
          </div>
        </motion.div>
        <motion.p
          className="mt-9 max-w-[36rem] font-serif text-[clamp(1rem,2.4vw,1.2rem)] italic leading-[1.7] text-[#617b7e] max-[520px]:mt-7 max-[520px]:text-[.95rem]"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          Wear your best attire in blue—formal, semi-formal, or smart casual, your choice. Either way, we are already happy that you are attending our biggest day.
        </motion.p>
      </motion.section>
      <motion.section
        className="flex flex-col items-center bg-[#f0fafc] px-6 py-[clamp(4rem,9vh,6rem)] text-center text-ink max-[520px]:px-5 max-[520px]:py-12"
        aria-labelledby="entourage-title"
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.p
          className="m-0 text-[clamp(1rem,2.2vw,1.2rem)] uppercase tracking-[.28em] text-[#50686a]"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          The Wedding
        </motion.p>
        <motion.h2
          className="m-1 font-[Allura,cursive] text-[clamp(3rem,8vw,5rem)] font-normal leading-none text-ink"
          id="entourage-title"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          Entourage
        </motion.h2>
        <motion.div
          className="w-full max-w-[46rem] text-center"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <h3 className="m-0 font-serif text-[clamp(1rem,2.5vw,1.25rem)] font-normal italic text-[#789092]">Principal Sponsors of Honor</h3>
          <div className="mt-7 grid grid-cols-2 gap-10 max-[520px]:mt-5 max-[520px]:gap-4">
            <div>
              <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Best Man</p>
              <p className="mt-2 text-[.9rem] uppercase tracking-[.08em] text-[#617b7e] max-[520px]:text-[.67rem]">Raymond R. Bagongon</p>
            </div>
            <div>
              <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Maid of Honor</p>
              <p className="mt-2 text-[.9rem] uppercase tracking-[.08em] text-[#617b7e] max-[520px]:text-[.67rem]">Janelle Macaranas</p>
            </div>
          </div>
        </motion.div>
        <div className="my-8 h-px w-[90%] bg-[#d8edf0] max-[520px]:my-6" aria-hidden="true" />
        <motion.div
          className="grid w-full max-w-[46rem] grid-cols-2 gap-10 text-center max-[520px]:gap-4"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <div>
            <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Groomsmen</p>
            <div className="mx-auto my-4 h-px w-16 bg-[#a0e0ef] max-[520px]:my-3 max-[520px]:w-12" aria-hidden="true" />
            <div className="space-y-3 max-[520px]:space-y-2">
              {groomsmen.map((name) => (
                <p className="m-0 text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]" key={name}>{name}</p>
              ))}
            </div>
          </div>
          <div>
            <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Bridesmaids</p>
            <div className="mx-auto my-4 h-px w-16 bg-[#a0e0ef] max-[520px]:my-3 max-[520px]:w-12" aria-hidden="true" />
            <div className="space-y-3 max-[520px]:space-y-2">
              {bridesmaids.map((name) => (
                <p className="m-0 text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]" key={name}>{name}</p>
              ))}
            </div>
          </div>
        </motion.div>
        <div className="my-8 h-px w-[90%] bg-[#d8edf0] max-[520px]:my-6" aria-hidden="true" />
        <motion.div
          className="w-full max-w-[46rem] text-center"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Flower Girls</p>
          <div className="mx-auto mt-4 space-y-3 max-[520px]:mt-3 max-[520px]:space-y-2">
            {flowerGirls.map((name) => (
              <p className="m-0 text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]" key={name}>{name}</p>
            ))}
          </div>
        </motion.div>
        <div className="my-8 h-px w-[90%] bg-[#b9dfe6] max-[520px]:my-6" aria-hidden="true" />
        <motion.div
          className="w-full max-w-[46rem] text-center"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <h3 className="m-0 font-serif text-[clamp(1rem,2.5vw,1.25rem)] font-normal italic text-[#789092]">Secondary Sponsors</h3>
          <div className="mt-7 space-y-6 max-[520px]:mt-5 max-[520px]:space-y-5">
            <div>
              <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Candle Sponsors</p>
              <div className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1 max-[520px]:mt-2 max-[520px]:gap-x-2">
                <p className="m-0 text-center text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]">Rezelda E. Mirabel</p>
                <p className="m-0 text-center text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]">Ednel J. Mirabel</p>
              </div>
            </div>
            <div>
              <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Veil Sponsors</p>
              <div className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1 max-[520px]:mt-2 max-[520px]:gap-x-2">
                <p className="m-0 text-center text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]">Levy Manlaran</p>
                <p className="m-0 text-center text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]">Alfredo Manlaran</p>
              </div>
            </div>
            <div>
              <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Chord Sponsors</p>
              <div className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1 max-[520px]:mt-2 max-[520px]:gap-x-2">
                <p className="m-0 text-center text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]">Lavernie M. Marban</p>
                <p className="m-0 text-center text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]">Van T. Marban</p>
              </div>
            </div>
          </div>
        </motion.div>
        <div className="my-8 h-px w-[90%] bg-[#b9dfe6] max-[520px]:my-6" aria-hidden="true" />
        <motion.p
          className="font-serif text-[clamp(1rem,2.5vw,1.3rem)] italic text-[#789092]"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          Parents of the Couple
        </motion.p>
        <motion.div
          className="mt-8 grid w-full max-w-[46rem] grid-cols-2 gap-12 text-center max-[520px]:mt-6 max-[520px]:gap-5"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <div>
            <h3 className="m-0 text-[.85rem] font-normal uppercase tracking-[.18em] text-[#50686a] max-[520px]:text-[.68rem]">Bride&apos;s Parents</h3>
            <div className="mx-auto my-4 h-px w-20 bg-[#a0e0ef] max-[520px]:my-3 max-[520px]:w-14" aria-hidden="true" />
            <div className="space-y-5 max-[520px]:space-y-4">
              <div>
                <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Older Brother</p>
                <p className="mt-1 text-[.9rem] uppercase tracking-[.08em] text-[#617b7e] max-[520px]:text-[.67rem]">Jerome E. Doble</p>
              </div>
              <div>
                <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Mother</p>
                <p className="mt-1 text-[.9rem] uppercase tracking-[.08em] text-[#617b7e] max-[520px]:text-[.67rem]">Liezl E. Doble</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="m-0 text-[.85rem] font-normal uppercase tracking-[.18em] text-[#50686a] max-[520px]:text-[.68rem]">Groom&apos;s Parents</h3>
            <div className="mx-auto my-4 h-px w-20 bg-[#a0e0ef] max-[520px]:my-3 max-[520px]:w-14" aria-hidden="true" />
            <div className="space-y-5 max-[520px]:space-y-4">
              <div>
                <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Father</p>
                <p className="mt-1 text-[.9rem] uppercase tracking-[.08em] text-[#617b7e] max-[520px]:text-[.67rem]">Romeo S. Lacar, Jr.</p>
              </div>
              <div>
                <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Mother</p>
                <p className="mt-1 text-[.9rem] uppercase tracking-[.08em] text-[#617b7e] max-[520px]:text-[.67rem]">Lovenia M. Lacar</p>
              </div>
            </div>
          </div>
        </motion.div>
        <div className="my-10 h-px w-[90%] bg-[#b9dfe6] max-[520px]:my-8" aria-hidden="true" />
        <motion.div
          className="w-full max-w-[46rem] text-center"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <h3 className="m-0 font-serif text-[clamp(1rem,2.5vw,1.25rem)] font-normal italic text-[#789092]">Principal Sponsors</h3>
          <div className="mt-7 w-full space-y-3 max-[520px]:mt-5 max-[520px]:space-y-2">
            {principalSponsors.map(([mr, mrs]) => (
              <div className="grid grid-cols-2 divide-x divide-[#b9dfe6]" key={`${mr}-${mrs}`}>
                <p className="m-0 px-4 text-right text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:px-2 max-[520px]:text-[.58rem]">{mr}</p>
                <p className="m-0 px-4 text-left text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:px-2 max-[520px]:text-[.58rem]">{mrs}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <div className="my-8 h-px w-[90%] bg-[#d8edf0] max-[520px]:my-6" aria-hidden="true" />
        <motion.div
          className="w-full max-w-[46rem] text-center"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <p className="m-0 mt-4 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Bible Bearer</p>
          <div className="max-[520px]:mt-3 max-[520px]:space-y-2">
            {bibleBearer.map((name) => (
              <p className="m-0 text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]" key={name}>{name}</p>
            ))}
          </div>
          <p className="m-0 mt-4 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Ring Bearer</p>
          <div className="max-[520px]:mt-3 max-[520px]:space-y-2">
            {ringBearers.map((name) => (
              <p className="m-0 text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]" key={name}>{name}</p>
            ))}
          </div>
          <p className="m-0 mt-4 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Coin Bearer</p>
          <div className="max-[520px]:mt-3 max-[520px]:space-y-2">
            {coinBearer.map((name) => (
              <p className="m-0 text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:text-[.58rem]" key={name}>{name}</p>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="w-full max-w-[46rem] text-center"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <p className="m-0 mt-6 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8] max-[520px]:text-[.55rem]">Here Comes the Bride</p>
          <p className="mt-3 text-[.78rem] uppercase tracking-[.06em] text-[#617b7e] max-[520px]:mt-2 max-[520px]:text-[.58rem]">Everlyn Encio</p>
        </motion.div>
        <div className="my-8 h-px w-[90%] bg-[#b9dfe6] max-[520px]:my-6" aria-hidden="true" />
        <motion.section
          className="w-full max-w-[52rem] text-center max-[520px]:-mx-5 max-[520px]:w-[calc(100%+2.5rem)] max-[520px]:max-w-none"
          aria-labelledby="gift-guides-title"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <div className="relative isolate aspect-[4/3] w-full overflow-hidden max-[520px]:aspect-[4/3]">
            <img className="absolute inset-0 z-0 h-full w-full object-cover object-[center_35%]" src="/wedding_images/IDS00502.jpg" alt="" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-white via-white/75 to-white/0" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 z-10 mx-auto w-full px-7 pb-8 text-[#354b4d] max-[520px]:px-5 max-[520px]:pb-5">
              <h3 className="m-0 font-serif text-[clamp(1.2rem,3vw,1.6rem)] font-normal italic text-[#50686a]" id="gift-guides-title">Gift Guides</h3>
              <p className="mx-auto mt-3 w-full max-w-[35rem] font-serif text-[1rem] leading-[1.45] text-[#354b4d] max-[520px]:text-[.95rem]">
                Your presence is the greatest gift we could ask for. However, should you wish to give us something more, a monetary gift would be sincerely appreciated as we begin this new chapter together.
              </p>
            </div>
          </div>
          <div className="bg-white px-7 py-8 max-[520px]:px-5 max-[520px]:py-7">
            <p className="mx-auto mt-3 w-full max-w-[27rem] font-serif text-[1.5rem] leading-[1.45] text-[#617b7e] max-[520px]:text-[1rem]">
              We would greatly appreciate if you make your gifts into cash instead :))
            </p>
            <div className="mx-auto my-6 h-px w-20 bg-[#a0e0ef]" aria-hidden="true" />
            <p className="m-0 text-[.7rem] uppercase tracking-[.16em] text-[#75aeb8]">GCash</p>
            <p className="mt-2 text-[1.15rem] font-medium tracking-[.1em] text-[#50686a]">09917729314</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button className="rounded-full border border-[#8bcfdd] bg-[#f7fcfd] px-6 py-2 text-[.75rem] uppercase tracking-[.16em] text-[#50686a] shadow-sm transition hover:bg-[#eaf7f9] focus-visible:outline-2 focus-visible:outline-[#68afbf] focus-visible:outline-offset-4" type="button" onClick={() => setPaymentQr('gcash')}>
                GCash
              </button>
              <button className="rounded-full border border-[#8bcfdd] bg-[#f7fcfd] px-6 py-2 text-[.75rem] uppercase tracking-[.16em] text-[#50686a] shadow-sm transition hover:bg-[#eaf7f9] focus-visible:outline-2 focus-visible:outline-[#68afbf] focus-visible:outline-offset-4" type="button" onClick={() => setPaymentQr('maribank')}>
                MariBank
              </button>
              <button className="rounded-full border border-[#8bcfdd] bg-[#f7fcfd] px-6 py-2 text-[.75rem] uppercase tracking-[.16em] text-[#50686a] shadow-sm transition hover:bg-[#eaf7f9] focus-visible:outline-2 focus-visible:outline-[#68afbf] focus-visible:outline-offset-4" type="button" onClick={() => setPaymentQr('gotyme')}>
                GoTyme
              </button>
            </div>
          </div>
        </motion.section>
      </motion.section>
      <motion.section
        className="flex flex-col items-center bg-ivory px-6 py-[clamp(4rem,9vh,6rem)] text-center text-ink max-[520px]:px-5 max-[520px]:py-12"
        aria-labelledby="invitation-title"
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h2
          className="m-0 font-serif text-[clamp(1.5rem,4vw,2.2rem)] font-normal italic text-[#617b7e]"
          id="invitation-title"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          With Grateful Hearts
        </motion.h2>
        <motion.p
          className="mt-5 max-w-[35rem] font-serif text-[clamp(1rem,2.5vw,1.2rem)] leading-[1.75] text-[#617b7e]"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          We are so grateful to share this beautiful day with the people we love. Your presence will make our celebration even more meaningful as we begin this new chapter together.
        </motion.p>
        <div className="my-8 h-px w-20 bg-[#a0e0ef]" aria-hidden="true" />
        <motion.div
          className="mt-10 w-full max-w-[28rem]"
          id="rsvp-here"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <h3 className="m-0 text-[clamp(1.1rem,2.8vw,1.4rem)] font-normal uppercase tracking-[.25em] text-[#50686a]">RSVP Here!</h3>
          <p className="mx-auto mt-4 max-w-[27rem] font-serif text-[.95rem] leading-[1.7] text-[#617b7e]">
            Please confirm your attendance on or before January 1, 2027. If we don&apos;t receive your response by the deadline, we&apos;ll unfortunately have to mark you as unable to attend, and we will give your slots to other visitors.
          </p>
          <div className="mx-auto mt-5 max-w-[27rem] rounded-[10px] border border-[#d8edf0] bg-[#f7fcfd] px-4 py-3 text-left text-[.85rem] leading-[1.6] text-[#617b7e]">
            <p className="m-0 font-medium text-[#50686a]">Name guide</p>
            <p className="mt-2 m-0">- Principal and Secondary Sponsors: enter <span className="font-medium">Mr. &amp; Mrs. + your last name</span>.</p>
            <p className="mt-2 m-0">- If you have the same last name as the Principal or Secondary Sponsor: enter <span className="font-medium">Mr. &amp; Mrs. + the Mr. First Name + your last name</span>.</p>
            <p className="mt-1 m-0">- Everyone else: enter your complete name. Please do not add a plus one.</p>
          </div>
          <form className="mt-6 flex flex-col items-center gap-4" onSubmit={checkRsvpName}>
            <label className="sr-only" htmlFor="rsvp-name">Your name</label>
            <input
              className="w-full rounded-[10px] border border-[#b9dfe6] bg-white px-4 py-3 text-center text-[.95rem] text-[#50686a] outline-none transition placeholder:text-[#9bb5b8] focus:border-[#68afbf] focus:ring-2 focus:ring-[#ccecf1]"
              id="rsvp-name"
              type="text"
              value={rsvpName}
              onChange={(event) => {
                setRsvpName(event.target.value)
                setRsvpSheet(null)
                if (rsvpStep !== 'name') {
                  setRsvpStep('name')
                  setRsvpError('')
                }
              }}
              placeholder="Enter your name"
            />
            {rsvpStep === 'name' && (
              <button
                className="rounded-[10px] border border-accent bg-[#8ed5e5] px-6 py-3 text-[.75rem] uppercase tracking-[.12em] text-white shadow-[0_5px_14px_rgb(76_157_174_/_16%)] transition hover:-translate-y-0.5 hover:bg-[#79c9da] focus-visible:outline-2 focus-visible:outline-[#68afbf] focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-60"
                type="submit"
                disabled={rsvpSubmitting || !rsvpName.trim()}
              >
                {rsvpSubmitting ? 'Checking name...' : 'Continue'}
              </button>
            )}
            {rsvpStep === 'choice' && (
              <motion.article
                className="w-full rounded-xl border border-[#b9dfe6] bg-[#f7fcfd] px-5 py-6 text-center shadow-[0_8px_22px_rgb(53_75_77_/_10%)]"
                role="dialog"
                aria-label="Confirm attendance"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h4 className="m-0 font-serif text-[1.25rem] font-normal italic text-[#50686a]">Your name is in the guest list!</h4>
                <p className="mt-3 font-serif text-[.95rem] leading-[1.6] text-[#617b7e]">Please let us know if you will be joining us personally.</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    className="rounded-[10px] border border-[#75bf9a] bg-[#b7e1cd] px-2 py-3 text-[.72rem] uppercase tracking-[.1em] text-[#315f4a] transition hover:bg-[#9fd5b9] focus-visible:outline-2 focus-visible:outline-[#68afbf] focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-60"
                    type="button"
                    disabled={rsvpSubmitting}
                    onClick={() => submitRsvp('Attending')}
                  >
                    {rsvpSubmitting ? 'Saving...' : 'Will Attend Personally'}
                  </button>
                  <button
                    className="rounded-[10px] border border-[#d99b9b] bg-[#f4cccc] px-2 py-3 text-[.72rem] uppercase tracking-[.1em] text-[#7a3f3f] transition hover:bg-[#edb8b8] focus-visible:outline-2 focus-visible:outline-[#68afbf] focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-60"
                    type="button"
                    disabled={rsvpSubmitting}
                    onClick={() => submitRsvp('Not Attending')}
                  >
                    Will Not Attend Personally
                  </button>
                </div>
                <button
                  className="mt-4 text-[.7rem] uppercase tracking-[.1em] text-[#648f96] underline underline-offset-4"
                  type="button"
                  onClick={() => setRsvpStep('name')}
                >
                  Change name
                </button>
              </motion.article>
            )}
            {rsvpError && (
              <p className="m-0 font-serif text-[.9rem] italic text-[#a45f5f]" role="alert">
                {rsvpError}
              </p>
            )}
          </form>
        </motion.div>
        <motion.article
          className="mt-12 w-full max-w-[42rem] rounded-xl border border-[#d8edf0] bg-white/90 px-7 py-8 text-left shadow-[0_16px_35px_rgb(53_75_77_/_16%),0_3px_8px_rgb(53_75_77_/_8%)] max-[520px]:px-5 max-[520px]:py-6"
          variants={reducedMotion ? stillEntrance : entrance}
        >
          <div className="flex flex-col items-center">
            <p className="m-0 text-center text-[clamp(.7rem,2.2vw,1rem)] uppercase tracking-[.25em] text-[#50686a]">Little Reminders</p>
            <div className="mt-4 mb-4 h-px w-20 bg-[#a0e0ef]" aria-hidden="true" />
          </div>
          <h3 className="m-0 text-center font-serif text-[clamp(1.2rem,3vw,1.6rem)] font-normal italic text-[#617b7e]">Ceremony Do&apos;s &amp; Don&apos;ts 🩵</h3>
          <p className="mx-auto mt-4 max-w-[34rem] text-center font-serif text-[.95rem] leading-[1.7] text-[#617b7e]">
            As we celebrate our union before God, we kindly ask our guests to observe the following:
          </p>
          <div className="mt-7 grid gap-7 sm:grid-cols-2 sm:gap-8">
            <div>
              <h4 className="m-0 text-[.8rem] font-medium uppercase tracking-[.18em] text-[#648f96]">Do&apos;s</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[.9rem] leading-[1.55] text-[#50686a]">
                <li>Come with a joyful and reverent heart.</li>
                <li>Join us in prayer and worship.</li>
                <li>Dress modestly and appropriately for the occasion.</li>
                <li>Keep your phones inside your bags during the ceremony.</li>
                <li>Celebrate, fellowship, and enjoy the day with love!</li>
              </ul>
            </div>
            <div>
              <h4 className="m-0 text-[.8rem] font-medium uppercase tracking-[.18em] text-[#648f96]">Don&apos;ts</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[.9rem] leading-[1.55] text-[#50686a]">
                <li>Please avoid revealing or inappropriate attire.</li>
                <li>Avoid unnecessary noise or disruptions during the ceremony.</li>
                <li>Avoid taking photos or videos let the official photographer and videographer do it for you.</li>
                <li>No alcohol or illegal substances, please.</li>
                <li>Avoid gossip, negativity, or inappropriate behavior.</li>
              </ul>
            </div>
          </div>
          <p className="mt-7 text-center font-serif text-[.95rem] italic leading-[1.7] text-[#617b7e]">
            “Let all things be done decently and in order.” — 1 Corinthians 14:40
          </p>
          <p className="mt-4 text-center font-serif text-[.95rem] leading-[1.7] text-[#617b7e]">
            Thank you for helping us make this day God-centered, peaceful, joyful, and memorable. We are blessed to celebrate with you! 🤍
          </p>
        </motion.article>
      </motion.section>
      <footer className="flex flex-col items-center bg-[#f0fafc] px-6 py-12 text-center text-[#50686a] max-[520px]:px-5 max-[520px]:py-10">
        <img className="h-auto w-[min(46vw,10rem)] object-contain" src="/images/wedding-logo.png" alt="Joanna and Gabby wedding logo" />
        <p className="mt-5 text-[.8rem] font-medium uppercase tracking-[.18em] text-[#50686a]">TO GOD BE ALL THE GLORY</p>
        <p className="mt-3 text-[.7rem] uppercase tracking-[.1em] text-[#789092]">INVITATION IS MADE BY THE GROOM HIMSELF &lt;3</p>
      </footer>
      {paymentQr && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172527]/75 p-4" onClick={() => setPaymentQr(null)}>
          <div className="relative max-h-[92vh] max-w-[min(90vw,28rem)] overflow-auto rounded-xl bg-white p-2 shadow-2xl" role="dialog" aria-modal="true" aria-label={`${paymentQr === 'gcash' ? 'GCash' : paymentQr === 'maribank' ? 'MariBank' : 'GoTyme'} payment QR code`} onClick={(event) => event.stopPropagation()}>
            <button className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-2xl leading-none text-[#354b4d] shadow focus-visible:outline-2 focus-visible:outline-[#68afbf]" type="button" aria-label="Close QR code" onClick={() => setPaymentQr(null)}>
              &times;
            </button>
            <img
              className="block max-h-[88vh] w-auto rounded-lg"
              src={paymentQr === 'gotyme' ? '/images/gotyme.jpg' : `/images/${paymentQr}-qr.png`}
              alt={`${paymentQr === 'maribank' ? 'MariBank' : paymentQr === 'gotyme' ? 'GoTyme' : 'GCash'} QR code for money transfer`}
            />
          </div>
        </div>
      )}
      {showRsvpConfirmation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172527]/75 p-4"
          role="presentation"
          onClick={() => setShowRsvpConfirmation(false)}
        >
          <div
            className="w-full max-w-[25rem] rounded-xl border border-[#b9dfe6] bg-white px-6 py-8 text-center shadow-2xl"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="rsvp-confirmation-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#b7e1cd] text-2xl text-[#315f4a]" aria-hidden="true">✓</div>
            <h3 className="mt-5 font-serif text-[1.35rem] font-normal italic text-[#50686a]" id="rsvp-confirmation-title">You already confirmed your attendance. Thank you!</h3>
            <p className="mt-3 font-serif text-[.95rem] leading-[1.6] text-[#617b7e]">Your response has been saved successfully.</p>
            <button
              className="mt-6 rounded-[10px] border border-accent bg-[#8ed5e5] px-6 py-3 text-[.75rem] uppercase tracking-[.12em] text-white transition hover:bg-[#79c9da] focus-visible:outline-2 focus-visible:outline-[#68afbf] focus-visible:outline-offset-4"
              type="button"
              onClick={() => setShowRsvpConfirmation(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
