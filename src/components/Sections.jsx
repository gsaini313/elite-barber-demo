import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  business,
  gallery,
  hours,
  images,
  img,
  marquee,
  reviews,
  serviceGroups,
  team,
} from '../data/site'
import { BookButton } from './Booking'
import { Counter, EASE, ImageReveal, Magnetic, Reveal, SplitText } from './motion'

/* ══ HERO ═══════════════════════════════════════════════════════════════ */
export function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // subtle pointer-driven tilt of the background
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const tx = useSpring(useTransform(mx, [-1, 1], [-18, 18]), { stiffness: 60, damping: 20 })
  const ty = useSpring(useTransform(my, [-1, 1], [-12, 12]), { stiffness: 60, damping: 20 })

  return (
    <section
      id="top"
      ref={ref}
      className="hero"
      onPointerMove={(e) => {
        mx.set((e.clientX / window.innerWidth) * 2 - 1)
        my.set((e.clientY / window.innerHeight) * 2 - 1)
      }}
    >
      <motion.div className="hero-media" style={{ y: imgY, scale: imgScale }}>
        <motion.img
          src={img(images.hero, 2400, 80)}
          srcSet={`${img(images.hero, 900)} 900w, ${img(images.hero, 1600)} 1600w, ${img(images.hero, 2400, 80)} 2400w`}
          sizes="100vw"
          alt="Client relaxing in a classic leather barber chair"
          style={{ x: tx, y: ty }}
          initial={{ scale: 1.3, filter: 'brightness(0.2)' }}
          animate={ready ? { scale: 1.08, filter: 'brightness(1)' } : {}}
          transition={{ duration: 2.4, ease: EASE }}
          fetchPriority="high"
        />
      </motion.div>
      <div className="hero-vignette" aria-hidden="true" />

      <motion.div className="hero-inner container" style={{ y: textY, opacity: fade }}>
        {ready && (
          <>
            <motion.p
              className="eyebrow hero-eyebrow"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: EASE }}
            >
              <span className="dot" /> Upper James · Hamilton, Ontario
            </motion.p>
            <h1 className="hero-title">
              <SplitText text="Precision." inView={false} delay={0.4} className="line" />
              <SplitText text="Craft." inView={false} delay={0.55} className="line italic gold" />
              <SplitText text="Character." inView={false} delay={0.7} className="line" />
            </h1>
            <motion.div
              className="hero-foot"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1, ease: EASE }}
            >
              <p className="lede">
                Hamilton Mountain’s neighbourhood barbershop for sharp fades, sculpted beards and
                the hot-towel finish you’ll think about all week.
              </p>
              <div className="hero-ctas">
                <Magnetic>
                  <BookButton className="btn btn-gold btn-lg">Book your chair</BookButton>
                </Magnetic>
                <a href="#services" className="btn btn-ghost btn-lg">
                  <span className="btn-label">View the menu</span>
                </a>
              </div>
              <ul className="hero-ratings" aria-label="Ratings">
                {business.ratings.map((r) => (
                  <li key={r.source}>
                    <span className="stars" aria-hidden="true">★★★★★</span>
                    <strong>{r.value}</strong>
                    <span>
                      {r.count} reviews · {r.source}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </motion.div>

      <motion.a
        href="#marquee"
        className="scroll-cue"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.6 }}
      >
        <span className="scroll-cue-line" />
        <span>Scroll</span>
      </motion.a>
    </section>
  )
}

/* ══ MARQUEE ════════════════════════════════════════════════════════════ */
export function Marquee() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  const row = [...marquee, ...marquee]
  return (
    <section id="marquee" ref={ref} className="marquee" aria-label="What we do">
      <motion.div className="marquee-track" style={{ x }}>
        <div className="marquee-inner">
          {[...row, ...row].map((m, i) => (
            <span key={i} className={i % 2 ? 'outline' : ''}>
              {m}
              <i aria-hidden="true">✦</i>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ══ ABOUT ══════════════════════════════════════════════════════════════ */
export function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['10%', '-15%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['30%', '-30%'])

  return (
    <section id="about" ref={ref} className="section about">
      <div className="container about-grid">
        <div className="about-media">
          <motion.div style={{ y: y1 }} className="about-main">
            <ImageReveal src={img(images.about, 1200)} alt="Black leather barber chair against a brick wall" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="about-detail">
            <ImageReveal src={img(images.aboutDetail, 700)} alt="Clippers, scissors and comb laid out on slate" delay={0.2} />
          </motion.div>
          <motion.div
            className="about-badge"
            initial={{ rotate: -40, opacity: 0 }}
            whileInView={{ rotate: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#circ">ELITE BARBER · HAMILTON · ONTARIO · EST. ON UPPER JAMES ·</textPath>
              </text>
            </svg>
            <span>✂</span>
          </motion.div>
        </div>

        <div className="about-copy">
          <Reveal>
            <p className="eyebrow">The studio</p>
          </Reveal>
          <h2 className="display">
            <SplitText text="Old-school standards." />
            <br />
            <SplitText text="New-school sharp." className="italic gold" delay={0.15} />
          </h2>
          <Reveal delay={0.15}>
            <p className="lede">
              Elite Barber is the Upper James shop where regulars have been sitting down for decades and
              their sons are now taking the chair next to them. We take our time on the consult, we take
              pride in the line-up, and we don’t let you leave until it’s right.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="body">
              Every visit includes a proper conversation about what you want, clean tools, a hot-towel
              finish where it counts, and styling advice to keep it looking fresh between visits.
            </p>
          </Reveal>

          <div className="stats">
            {[
              { n: 783, label: 'Five-star reviews', suffix: '+' },
              { n: 5.0, label: 'Average rating', decimals: 1 },
              { n: 20, label: 'Years of loyal clients', suffix: '+' },
              { n: 7, label: 'Days a week' },
            ].map((s, i) => (
              <Reveal key={s.label} delay={0.1 * i} className="stat">
                <strong>
                  <Counter to={s.n} decimals={s.decimals ?? 0} suffix={s.suffix ?? ''} />
                </strong>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══ SERVICES ═══════════════════════════════════════════════════════════ */
export function Services() {
  const reduce = useReducedMotion()
  const [hover, setHover] = useState(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 150, damping: 20 })
  const sy = useSpring(y, { stiffness: 150, damping: 20 })
  const ref = useRef(null)

  // Photo sits just below-right of the pointer, clear of the hovered row.
  // Near the right edge it flips left; near the bottom it flips above the row.
  const PREVIEW_W = 220
  const PREVIEW_H = 275
  const GAP_X = 18
  const GAP_Y = 12
  const EDGE = 16
  const placePreview = (e) => {
    const menu = e.currentTarget.getBoundingClientRect()
    const row = e.target.closest?.('.menu-row')?.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight

    let left = e.clientX + GAP_X
    if (left + PREVIEW_W > vw - EDGE) left = e.clientX - GAP_X - PREVIEW_W

    const below = row ? row.bottom + GAP_Y : e.clientY + GAP_Y * 2
    const above = row ? row.top - GAP_Y - PREVIEW_H : e.clientY - GAP_Y * 2 - PREVIEW_H
    let top = below
    if (below + PREVIEW_H > vh - EDGE) top = above
    top = Math.min(Math.max(top, EDGE), vh - EDGE - PREVIEW_H)

    x.set(left - menu.left)
    y.set(top - menu.top)
  }

  return (
    <section id="services" className="section services" ref={ref}>
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">The menu</p>
          </Reveal>
          <h2 className="display">
            <SplitText text="Services &" /> <SplitText text="pricing" className="italic gold" delay={0.1} />
          </h2>
          <Reveal delay={0.2}>
            <p className="lede narrow">
              Honest prices, no surprises. Every service can be booked online with the barber of your choice.
            </p>
          </Reveal>
        </div>

        <div
          className="menu"
          onPointerMove={(e) => {
            placePreview(e)
          }}
          onPointerLeave={() => setHover(null)}
        >
          {serviceGroups.map((g, gi) => (
            <div className="menu-group" key={g.title} onPointerEnter={() => setHover(g.image)}>
              <Reveal className="menu-group-head">
                <span className="menu-index">0{gi + 1}</span>
                <h3>{g.title}</h3>
              </Reveal>
              <ul>
                {g.items.map((s, i) => (
                  <Reveal as="li" key={s.name} delay={0.06 * i} className={`menu-item ${s.featured ? 'is-featured' : ''}`}>
                    <BookButton
                      className="menu-row"
                      aria-label={`Book ${s.name}, ${s.time}, $${s.price}`}
                      data-cursor="view"
                    >
                      <span className="menu-name">
                        {s.name}
                        {s.featured && <em className="tag">Most booked</em>}
                      </span>
                      <span className="menu-leader" aria-hidden="true" />
                      <span className="menu-price">
                        <sup>$</sup>
                        {s.price}
                      </span>
                      <span className="menu-meta">
                        <span>{s.note}</span>
                        <span className="menu-time">{s.time}</span>
                      </span>
                      <span className="menu-arrow" aria-hidden="true">→</span>
                    </BookButton>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}

          {!reduce && (
            <motion.div className="menu-preview" style={{ x: sx, y: sy }} aria-hidden="true">
              <AnimatePresence mode="popLayout">
                {hover && (
                  <motion.img
                    key={hover}
                    src={img(images[hover], 600)}
                    alt=""
                    initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.9, rotate: 6 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        <Reveal className="services-foot">
          <p>All prices in CAD. Card and cash accepted. Walk-ins welcome when chairs are free.</p>
          <BookButton className="btn btn-gold">Book a service</BookButton>
        </Reveal>
      </div>
    </section>
  )
}

/* ══ GALLERY: sticky horizontal scroll ══════════════════════════════════ */
export function Gallery() {
  const ref = useRef(null)
  const track = useRef(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  useEffect(() => {
    const measure = () => {
      if (!track.current) return
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <section
      ref={ref}
      className="gallery"
      aria-label="Gallery"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="gallery-sticky">
        <div className="container gallery-head">
          <p className="eyebrow">In the chair</p>
          <h2 className="display">
            The <em className="gold">craft</em>, up close
          </h2>
        </div>
        <motion.div ref={track} className="gallery-track" style={{ x }}>
          {gallery.map((g, i) => (
            <motion.figure
              key={g.id}
              className={`gallery-item ${i % 3 === 1 ? 'tall' : ''}`}
              whileHover={{ y: -12 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <img src={img(g.id, 900)} alt={g.caption} loading="lazy" decoding="async" />
              <figcaption>
                <span>0{i + 1}</span> {g.caption}
              </figcaption>
            </motion.figure>
          ))}
          <div className="gallery-end">
            <p className="display small">
              Your turn<span className="gold">.</span>
            </p>
            <Magnetic>
              <BookButton className="btn btn-gold btn-lg">Book now</BookButton>
            </Magnetic>
          </div>
        </motion.div>
        <div className="container">
          <div className="gallery-progress" aria-hidden="true">
            <motion.span style={{ scaleX: progress }} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══ TEAM ═══════════════════════════════════════════════════════════════ */
function TeamCard({ m, i }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 20 })
  const sry = useSpring(ry, { stiffness: 200, damping: 20 })
  const reduce = useReducedMotion()
  const initials = m.mark ?? m.name[0]
  return (
    <Reveal delay={i * 0.1} y={60} className="team-card-wrap">
      <motion.article
        className="team-card"
        style={{ rotateX: srx, rotateY: sry }}
        onPointerMove={(e) => {
          if (reduce) return
          const r = e.currentTarget.getBoundingClientRect()
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 14)
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14)
          e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
          e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
        }}
        onPointerLeave={() => {
          rx.set(0)
          ry.set(0)
        }}
      >
        <div className="team-monogram" aria-hidden="true">
          {initials}
        </div>
        <div className="team-body">
          <p className="team-role">{m.role}</p>
          <h3>{m.name}</h3>
          <p>{m.blurb}</p>
          <BookButton className="link-underline" aria-label={`Book with ${m.name}`}>
            Book with {m.name} →
          </BookButton>
        </div>
      </motion.article>
    </Reveal>
  )
}

export function Team() {
  return (
    <section id="team" className="section team">
      <div className="container">
        <div className="section-head row">
          <div>
            <Reveal>
              <p className="eyebrow">The barbers</p>
            </Reveal>
            <h2 className="display">
              <SplitText text="Hands you" /> <SplitText text="can trust" className="italic gold" delay={0.1} />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="lede narrow">
              Four barbers, one standard. Choose your favourite when you book, or let us match you with
              whoever’s free first.
            </p>
          </Reveal>
        </div>
        <div className="team-grid">
          {team.map((m, i) => (
            <TeamCard key={m.name} m={m} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══ REVIEWS ════════════════════════════════════════════════════════════ */
export function Reviews() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (paused || reduce) return
    const t = setInterval(() => setI((v) => (v + 1) % reviews.length), 6500)
    return () => clearInterval(t)
  }, [paused, reduce])
  const r = reviews[i]
  const go = (d) => setI((v) => (v + d + reviews.length) % reviews.length)

  return (
    <section
      id="reviews"
      className="section reviews"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container reviews-inner">
        <Reveal className="reviews-score">
          <p className="big-score">
            <Counter to={5.0} decimals={1} />
          </p>
          <p className="stars" aria-label="5 out of 5 stars">★★★★★</p>
          <p>783 reviews on Setmore · 4.9 from 504 on Google</p>
        </Reveal>

        <div className="reviews-stage" aria-live="polite">
          <span className="quote-mark" aria-hidden="true">“</span>
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <blockquote>{r.quote}</blockquote>
              <figcaption>
                <strong>{r.author}</strong> · via {r.source}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="reviews-nav">
            <button className="round-btn" onClick={() => go(-1)} aria-label="Previous review">←</button>
            <div className="reviews-dots" role="tablist" aria-label="Choose review">
              {reviews.map((_, k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={k === i}
                  aria-label={`Review ${k + 1}`}
                  className={k === i ? 'is-active' : ''}
                  onClick={() => setI(k)}
                >
                  {k === i && !paused && !reduce && (
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 6.5, ease: 'linear' }}
                    />
                  )}
                </button>
              ))}
            </div>
            <button className="round-btn" onClick={() => go(1)} aria-label="Next review">→</button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══ VISIT ══════════════════════════════════════════════════════════════ */
function useTorontoNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])
  return useMemo(() => {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Toronto',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now)
    const get = (t) => parts.find((p) => p.type === t)?.value
    const dayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
    const minutes = Number(get('hour')) * 60 + Number(get('minute'))
    return { dayIdx, minutes }
  }, [now])
}

const toMin = (s) => {
  const [h, m] = s.split(':').map(Number)
  return h * 60 + m
}
const fmt = (s) => {
  const [h, m] = s.split(':').map(Number)
  const ap = h >= 12 ? 'PM' : 'AM'
  const hh = h % 12 || 12
  return m ? `${hh}:${String(m).padStart(2, '0')} ${ap}` : `${hh} ${ap}`
}

export function Visit() {
  const { dayIdx, minutes } = useTorontoNow()
  const today = hours[dayIdx]
  const isOpen = today && minutes >= toMin(today.open) && minutes < toMin(today.close)
  let status
  if (isOpen) {
    status = `Open now · until ${fmt(today.close)}`
  } else if (today && minutes < toMin(today.open)) {
    status = `Closed · opens ${fmt(today.open)} today`
  } else {
    const next = hours[(dayIdx + 1) % 7]
    status = `Closed · opens ${fmt(next.open)} ${next.day}`
  }

  return (
    <section id="visit" className="section visit">
      <div className="container visit-grid">
        <div className="visit-copy">
          <Reveal>
            <p className="eyebrow">Visit the shop</p>
          </Reveal>
          <h2 className="display">
            <SplitText text="On the Mountain," />
            <br />
            <SplitText text="on Upper James." className="italic gold" delay={0.15} />
          </h2>

          <Reveal delay={0.1} className={`status ${isOpen ? 'is-open' : ''}`}>
            <span className="pulse" aria-hidden="true" />
            {status}
          </Reveal>

          <div className="visit-cols">
            <Reveal delay={0.15}>
              <h3 className="mini">Address</h3>
              <address>
                {business.street}
                <br />
                {business.city}
              </address>
              <a href={business.mapsUrl} target="_blank" rel="noopener" className="link-underline">
                Get directions ↗
              </a>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="mini">Contact</h3>
              <p>
                <a href={business.phoneHref} className="link-underline">{business.phone}</a>
                <br />
                <a href={`mailto:${business.email}`} className="link-underline small">{business.email}</a>
                <br />
                <a href={business.instagram} target="_blank" rel="noopener" className="link-underline small">
                  {business.instagramHandle}
                </a>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <h3 className="mini">Hours</h3>
            <table className="hours">
              <tbody>
                {hours.map((h, k) => (
                  <tr key={h.day} className={k === dayIdx ? 'is-today' : ''}>
                    <th scope="row">{h.day}</th>
                    <td>
                      {fmt(h.open)} – {fmt(h.close)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={60} className="visit-map">
          <iframe
            title="Map showing Elite Barber at 646 Upper James St, Hamilton"
            src={business.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  )
}

/* ══ FOOTER ═════════════════════════════════════════════════════════════ */
export function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])
  const year = new Date().getFullYear()
  return (
    <footer ref={ref} className="footer">
      <div className="container footer-top">
        <div>
          <p className="display small">
            Look sharp. <em className="gold">Feel elite.</em>
          </p>
          <BookButton className="btn btn-gold">Book an appointment</BookButton>
        </div>
        <nav aria-label="Footer" className="footer-links">
          <a href="#services">Services</a>
          <a href="#about">Studio</a>
          <a href="#team">Barbers</a>
          <a href="#reviews">Reviews</a>
          <a href="#visit">Visit</a>
          <a href={business.instagram} target="_blank" rel="noopener">Instagram ↗</a>
        </nav>
      </div>
      <motion.p className="footer-giant" style={{ y }} aria-hidden="true">
        ELITE
      </motion.p>
      <div className="container footer-bottom">
        <p>© {year} Elite Barber · {business.street}, Hamilton</p>
        <p>
          Photography via <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> · Booking by{' '}
          <a href="https://www.setmore.com" target="_blank" rel="noopener">Setmore</a>
        </p>
        <a href="#top" className="to-top">Back to top ↑</a>
      </div>
    </footer>
  )
}
