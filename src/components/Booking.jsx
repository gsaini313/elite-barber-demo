import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BOOKING_URL, business, images, img } from '../data/site'
import { EASE, Reveal, SplitText } from './motion'

const BookingCtx = createContext({ open: () => {} })
export const useBooking = () => useContext(BookingCtx)

export function BookingProvider({ children }) {
  const [isOpen, setOpen] = useState(false)
  const lastFocus = useRef(null)
  const open = useCallback(() => {
    lastFocus.current = document.activeElement
    setOpen(true)
  }, [])
  const close = useCallback(() => {
    setOpen(false)
    lastFocus.current?.focus?.()
  }, [])
  return (
    <BookingCtx.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>{isOpen && <BookingModal onClose={close} />}</AnimatePresence>
    </BookingCtx.Provider>
  )
}

/** Reusable booking button. Opens the Setmore modal; falls back to a normal link without JS. */
export function BookButton({ children = 'Book an appointment', className = 'btn btn-gold', ...rest }) {
  const { open } = useBooking()
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return
        e.preventDefault()
        open()
      }}
      {...rest}
    >
      {className.split(' ').includes('btn') ? (
        <>
          <span className="btn-label">{children}</span>
          {className.includes('btn-gold') && <span className="btn-shine" aria-hidden="true" />}
        </>
      ) : (
        children
      )}
    </a>
  )
}

function SetmoreFrame({ title = 'Book with Elite Barber on Setmore' }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`setmore-frame ${loaded ? 'is-loaded' : ''}`}>
      {!loaded && (
        <div className="setmore-loading" aria-hidden="true">
          <span className="pole" />
          <p>Opening the appointment book…</p>
        </div>
      )}
      <iframe
        src={BOOKING_URL}
        title={title}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        allow="payment"
      />
    </div>
  )
}

function BookingModal({ onClose }) {
  const panel = useRef(null)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll('a,button,iframe,[tabindex]:not([tabindex="-1"])')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.documentElement.classList.add('modal-open')
    panel.current?.querySelector('button')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('modal-open')
    }
  }, [onClose])

  return (
    <motion.div
      className="modal-root"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4, delay: 0.2 } }}
    >
      <div className="modal-backdrop" onClick={onClose} />
      <motion.div
        ref={panel}
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-title"
        initial={{ clipPath: 'inset(50% 50% 50% 50% round 24px)', opacity: 0 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1 }}
        exit={{ clipPath: 'inset(50% 50% 50% 50% round 24px)', opacity: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <header className="modal-head">
          <div>
            <p className="eyebrow">Reserve your chair</p>
            <h2 id="book-title">Book at Elite Barber</h2>
          </div>
          <div className="modal-actions">
            <a className="link-underline" href={BOOKING_URL} target="_blank" rel="noopener">
              Open in new tab ↗
            </a>
            <button className="icon-btn" onClick={onClose} aria-label="Close booking">
              <span />
              <span />
            </button>
          </div>
        </header>
        <SetmoreFrame />
      </motion.div>
    </motion.div>
  )
}

/** Full section with the Setmore booking page embedded inline. */
export function BookingSection() {
  return (
    <section id="book" className="section booking">
      <div className="booking-bg" aria-hidden="true">
        <img src={img(images.booking, 2000)} alt="" loading="lazy" />
      </div>
      <div className="container booking-grid">
        <div className="booking-copy">
          <Reveal>
            <p className="eyebrow">Book online · 24/7</p>
          </Reveal>
          <h2 className="display">
            <SplitText text="Your chair" />
            <br />
            <SplitText text="is waiting." className="italic gold" delay={0.15} />
          </h2>
          <Reveal delay={0.2}>
            <p className="lede">
              Pick your barber, your service and your time. Instant confirmation, and you can
              cancel or reschedule up to 2 hours before.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="booking-alt">
            <p>Prefer to talk?</p>
            <a className="link-underline big" href={business.phoneHref}>
              {business.phone}
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.1} y={60} className="booking-embed">
          <SetmoreFrame title="Setmore booking calendar for Elite Barber" />
        </Reveal>
      </div>
    </section>
  )
}
