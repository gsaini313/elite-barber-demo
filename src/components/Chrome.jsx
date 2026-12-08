import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { business } from '../data/site'
import { BookButton } from './Booking'
import { EASE, Magnetic } from './motion'

/* ── Page-load intro: monogram draws, then curtains part ─────────────── */
export function Intro({ onDone }) {
  const reduce = useReducedMotion()
  useEffect(() => {
    const t = setTimeout(onDone, reduce ? 50 : 2300)
    return () => clearTimeout(t)
  }, [onDone, reduce])

  return (
    <motion.div
      className="intro"
      aria-hidden="true"
      exit={{ opacity: 0, transition: { duration: 0.01, delay: 1.1 } }}
    >
      <motion.div
        className="intro-curtain top"
        exit={{ y: '-100%', transition: { duration: 1.1, ease: EASE } }}
      />
      <motion.div
        className="intro-curtain bottom"
        exit={{ y: '100%', transition: { duration: 1.1, ease: EASE } }}
      />
      <motion.div className="intro-mark" exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}>
        <svg viewBox="0 0 120 120" width="120" height="120">
          <motion.circle
            cx="60" cy="60" r="56" fill="none" stroke="var(--gold)" strokeWidth="1"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, ease: EASE }}
          />
          <motion.text
            x="60" y="74" textAnchor="middle" className="intro-eb"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
          >
            EB
          </motion.text>
        </svg>
        <motion.p
          className="intro-word"
          initial={{ opacity: 0, letterSpacing: '0.2em' }}
          animate={{ opacity: 1, letterSpacing: '0.6em' }}
          transition={{ duration: 1.4, delay: 0.7, ease: EASE }}
        >
          ELITE BARBER
        </motion.p>
        <motion.span
          className="intro-line"
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.9, ease: EASE }}
        />
      </motion.div>
    </motion.div>
  )
}

/* ── Navigation ──────────────────────────────────────────────────────── */
const links = [
  ['Services', '#services'],
  ['Studio', '#about'],
  ['Barbers', '#team'],
  ['Reviews', '#reviews'],
  ['Visit', '#visit'],
]

export function Nav({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    let last = 0
    return scrollY.on('change', (y) => {
      setScrolled(y > 40)
      setHidden(y > last && y > 400 && !menu)
      last = y
    })
  }, [scrollY, menu])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menu)
  }, [menu])

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={ready ? { y: hidden ? -110 : 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <a href="#top" className="brand" aria-label="Elite Barber home">
          <span className="brand-mark">EB</span>
          <span className="brand-word">
            Elite <em>Barber</em>
          </span>
        </a>
        <nav aria-label="Primary" className="nav-links">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="nav-link">
              <span data-text={label}>{label}</span>
            </a>
          ))}
        </nav>
        <div className="nav-cta">
          <a href={business.phoneHref} className="nav-phone">
            {business.phone}
          </a>
          <Magnetic>
            <BookButton className="btn btn-gold btn-sm">Book now</BookButton>
          </Magnetic>
          <button
            className={`burger ${menu ? 'is-open' : ''}`}
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu((m) => !m)}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <nav aria-label="Mobile">
              {links.map(([label, href], i) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={() => setMenu(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: EASE }}
                >
                  <small>0{i + 1}</small>
                  {label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="mobile-menu-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <a href={business.phoneHref}>{business.phone}</a>
              <p>{business.street}, Hamilton</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ── Scroll progress hairline ─────────────────────────────────────────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

/* ── Custom cursor (fine pointers only) ───────────────────────────────── */
export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [state, setState] = useState('')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setEnabled(mq.matches && !reduce)
  }, [reduce])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target.closest?.('[data-cursor], a, button')
      setState(t ? t.dataset.cursor || 'link' : '')
    }
    const leave = () => setState('hidden')
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} aria-hidden="true" />
      <motion.div className={`cursor-ring ${state ? `is-${state}` : ''}`} style={{ x: sx, y: sy }} aria-hidden="true">
        <span>{state === 'drag' ? 'Drag' : state === 'view' ? 'Book' : ''}</span>
      </motion.div>
    </>
  )
}

/* ── Sticky mobile booking bar ────────────────────────────────────────── */
export function MobileBar() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useEffect(() => scrollY.on('change', (y) => setShow(y > 600)), [scrollY])
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="mobile-bar"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <a href={business.phoneHref} className="btn btn-ghost btn-sm">
            <span className="btn-label">Call</span>
          </a>
          <BookButton className="btn btn-gold btn-sm">Book now</BookButton>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
