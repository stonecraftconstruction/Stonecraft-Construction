import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: StonecraftLanding,
})

/* ── Icons (inline SVG) ── */
const IconConstruction = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 20h20M4 20V10l8-8 8 8v10"/>
    <path d="M9 20v-6h6v6"/>
  </svg>
)
const IconPaving = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="14" width="5" height="5" rx="0.5"/>
    <rect x="9" y="14" width="5" height="5" rx="0.5"/>
    <rect x="16" y="14" width="6" height="5" rx="0.5"/>
    <rect x="2" y="7" width="8" height="5" rx="0.5"/>
    <rect x="12" y="7" width="10" height="5" rx="0.5"/>
    <rect x="2" y="2" width="20" height="3" rx="0.5"/>
  </svg>
)
const IconLandscaping = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22V12"/>
    <path d="M8 6a4 4 0 0 0 8 0c0-4-4-4-4-6C12 0 8 2 8 6Z"/>
    <path d="M5 12a4 4 0 0 0 4 4 4 4 0 0 0-4-4Z"/>
    <path d="M19 12a4 4 0 0 1-4 4 4 4 0 0 1 4-4Z"/>
    <line x1="2" y1="22" x2="22" y2="22"/>
  </svg>
)
const IconElectrical = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
)
const IconInterior = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <rect x="9" y="12" width="6" height="9"/>
  </svg>
)
const IconFencing = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="2" y1="20" x2="22" y2="20"/>
    <line x1="6" y1="8" x2="6" y2="20"/>
    <line x1="12" y1="8" x2="12" y2="20"/>
    <line x1="18" y1="8" x2="18" y2="20"/>
    <polyline points="4 8 6 4 8 8"/>
    <polyline points="10 8 12 4 14 8"/>
    <polyline points="16 8 18 4 20 8"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
  </svg>
)
const IconPainting = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 3H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/>
    <path d="M19 11v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8"/>
    <line x1="12" y1="2" x2="12" y2="6"/>
  </svg>
)
const IconRenovation = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
)
const IconClose = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)
const IconArrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
)
const IconPhone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.79h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)
const IconMail = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
)
const IconLocation = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)
const IconWhatsApp = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
  </svg>
)
const IconInstagram = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
)
const IconFacebook = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)
const IconYouTube = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
)
const IconChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
)
const IconMenu = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
)

/* ── Data ── */
const SERVICES = [
  { id: 1, icon: <IconConstruction />, title: 'Construction', desc: 'Comprehensive building and general contracting services executed with precision — from structural groundwork to full project delivery.' },
  { id: 2, icon: <IconPaving />, title: 'Paving', desc: 'Premium driveways, structural walkways, and high-durability outdoor surfaces finished to the highest standard.' },
  { id: 3, icon: <IconLandscaping />, title: 'Landscaping', desc: 'Elite outdoor layout design, water features, and grounds styling that transforms exterior spaces into curated environments.' },
  { id: 4, icon: <IconElectrical />, title: 'Electrical Services', desc: 'Professional wiring, structural installations, and systematic maintenance performed by certified Stonecraft technicians.' },
  { id: 5, icon: <IconInterior />, title: 'Interior Design', desc: 'Premium interior finishes, spatial planning, and aesthetic remodeling layout execution — every detail considered.' },
  { id: 6, icon: <IconFencing />, title: 'Fencing', desc: 'Secure, high-quality perimeter installations and boundary wall construction built to last decades.' },
  { id: 7, icon: <IconPainting />, title: 'Painting', desc: 'Flawless interior and exterior painting using premium-grade coatings, applied with meticulous surface preparation.' },
  { id: 8, icon: <IconRenovation />, title: 'Renovations', desc: 'Comprehensive property renovations from concept to handover — residential, commercial, and industrial scope welcomed.' },
]

const GALLERY_ITEMS = [
  { id: 1, tag: 'Stonecraft Lusaka Paving Project', span: 'large' },
  { id: 2, tag: 'Stonecraft Commercial Construction', span: 'small' },
  { id: 3, tag: 'Stonecraft Residential Landscaping', span: 'small' },
  { id: 4, tag: 'Stonecraft Perimeter Fencing — Copperbelt', span: 'medium' },
  { id: 5, tag: 'Stonecraft Interior Remodel — Kitwe', span: 'medium' },
  { id: 6, tag: 'Stonecraft Industrial Paving — Ndola', span: 'small' },
]

const REVIEWS = [
  { quote: 'Stonecraft delivered our commercial complex three weeks ahead of schedule without compromising a single detail. The finish quality is exceptional — you can feel the precision in every surface.', name: 'Mwansa Chipili', role: 'Director, Chipili Properties Ltd', stars: 5 },
  { quote: 'Our driveway paving project was handled with extraordinary professionalism. The Stonecraft team communicated every step, respected our timeline, and left the site spotless.', name: 'Grace Mutale', role: 'Homeowner, Kwacha Estate', stars: 5 },
  { quote: 'I commissioned Stonecraft for a full exterior renovation and landscaping design. The result surpassed every expectation — architectural, detailed, and built to endure.', name: 'Bwalya Tembo', role: 'Property Investor, Kitwe', stars: 5 },
  { quote: 'Transparent pricing, zero surprises, and a crew that takes genuine pride in their craft. Stonecraft are the only contractors I recommend to my clients in Zambia.', name: 'Chanda Musonda', role: 'Real Estate Consultant', stars: 5 },
]

/* ── Gallery placeholder ── */
function GalleryPlaceholder({ idx }: { idx: number }) {
  const shades = ['#1c1c1c', '#181818', '#202020', '#1a1a1a', '#1e1e1e', '#161616']
  const shade2 = ['#242424', '#222222', '#282828', '#232323', '#262626', '#1e1e1e']
  return (
    <div style={{
      width: '100%', height: '100%',
      background: `linear-gradient(135deg, ${shades[idx % 6]} 0%, ${shade2[idx % 6]} 100%)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      <svg width="100%" height="100%" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', inset: 0, opacity: 0.15 }} preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={`gp${idx}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="none" stroke="#ffffff" strokeWidth="0.4"/>
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#gp${idx})`}/>
      </svg>
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '1rem' }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1" style={{ display: 'block', margin: '0 auto 0.5rem' }}>
          <rect x="3" y="3" width="18" height="18" rx="1"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21 15 16 10 5 21"/>
        </svg>
        <div style={{ color: '#2e2e2e', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'Outfit, sans-serif' }}>
          Project Image
        </div>
      </div>
    </div>
  )
}

/* ── Quotation Modal ── */
function QuotationModal({ service, onClose }: { service?: string; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1200)
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button onClick={onClose} aria-label="Close"
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)' }}>
          <IconClose />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--slate-mid)', border: '1px solid var(--gray-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--white)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 600, color: 'var(--white)', margin: '0 0 0.75rem' }}>Request Received</h3>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', lineHeight: 1.7, margin: '0 0 1.5rem' }}>
              A Stonecraft consultant will contact you within 24 hours to discuss your project scope.
            </p>
            <button className="btn-outline" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '1.75rem' }}>
              <div className="section-label" style={{ marginBottom: '0.75rem' }}>Stonecraft Quotation</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 600, color: 'var(--white)', margin: 0, lineHeight: 1.2 }}>
                Get an Instant Quote
              </h2>
              <p style={{ color: 'var(--gray-400)', fontSize: '0.85rem', marginTop: '0.5rem', lineHeight: 1.6 }}>
                Share your project scope and we'll deliver a precise, obligation-free quotation.
              </p>
            </div>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
                <div className="form-field">
                  <label>Full Name</label>
                  <input type="text" placeholder="Your name" required />
                </div>
                <div className="form-field">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="+260 9XX XXX XXX" required />
                </div>
              </div>
              <div className="form-field">
                <label>Email Address</label>
                <input type="email" placeholder="your@email.com" />
              </div>
              <div className="form-field">
                <label>Service Required</label>
                <select required defaultValue={service || ''}>
                  <option value="" disabled>Select a service</option>
                  {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label>Project Description</label>
                <textarea rows={3} placeholder="Describe your project scope, location, and timeline..." required />
              </div>
              <button type="submit" className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem', opacity: loading ? 0.7 : 1 }}
                disabled={loading}>
                {loading ? 'Sending Request…' : <><span>Submit Request</span> <IconArrow /></>}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

/* ── Main Component ── */
export default function StonecraftLanding() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [quoteService, setQuoteService] = useState<string | undefined>()
  const [showAllServices, setShowAllServices] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  function openQuote(service?: string) {
    setQuoteService(service)
    setQuoteOpen(true)
  }

  const visibleServices = showAllServices ? SERVICES : SERVICES.slice(0, 6)

  return (
    <div style={{ background: 'var(--black)', minHeight: '100vh' }}>
      <div className="noise-overlay" />

      {/* ── NAVIGATION ── */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500, background: 'rgba(10,10,10,0.93)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--slate-light)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: 32, height: 32, background: 'var(--white)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--black)">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              </svg>
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--white)', letterSpacing: '0.04em' }}>
              STONECRAFT
            </span>
          </a>

          <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {['Services', 'About', 'Projects', 'Reviews', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="nav-link"
                style={{ display: link === 'Services' || link === 'About' || link === 'Projects' || link === 'Reviews' || link === 'Contact' ? undefined : 'none' }}>
                {link}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn-primary" onClick={() => openQuote()} style={{ fontSize: '0.74rem', padding: '0.65rem 1.4rem' }}>
              Free Quote
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-300)', display: 'flex' }}
              aria-label="Menu">
              <IconMenu />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div style={{ background: 'var(--charcoal)', borderTop: '1px solid var(--slate-light)', padding: '1rem 2rem 1.5rem' }}>
            {['Services', 'About', 'Projects', 'Reviews', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="nav-link"
                style={{ display: 'block', padding: '0.6rem 0' }}
                onClick={() => setMobileMenuOpen(false)}>
                {link}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section id="hero" className="hero-bg" style={{ paddingTop: 64 }}>
        <div className="hero-grid-bg" />

        {/* Architectural illustration panel */}
        <div className="hero-image-panel">
          <svg width="100%" height="100%" viewBox="0 0 700 900" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="panelGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#141414"/>
                <stop offset="100%" stopColor="#0d0d0d"/>
              </linearGradient>
              <pattern id="heroGrid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                <rect width="50" height="50" fill="none" stroke="#1e1e1e" strokeWidth="0.6"/>
              </pattern>
            </defs>
            <rect width="700" height="900" fill="url(#panelGrad)"/>
            <rect width="700" height="900" fill="url(#heroGrid)" opacity="0.8"/>
            {/* Main building */}
            <rect x="80" y="180" width="280" height="520" fill="#181818" stroke="#252525" strokeWidth="1.5"/>
            {/* Windows grid */}
            {[0,1,2,3,4,5,6].map(row => [0,1,2].map(col => (
              <rect key={`${row}-${col}`} x={110 + col * 85} y={210 + row * 68} width="55" height="42" fill="#1d1d1d" stroke="#2a2a2a" strokeWidth="0.8"/>
            )))}
            {/* Entrance */}
            <rect x="175" y="590" width="90" height="110" fill="#161616" stroke="#282828" strokeWidth="1"/>
            {/* Right tower */}
            <rect x="390" y="100" width="220" height="600" fill="#1a1a1a" stroke="#242424" strokeWidth="1.5"/>
            {[0,1,2,3,4,5,6,7,8].map(row => [0,1].map(col => (
              <rect key={`t${row}-${col}`} x={408 + col * 96} y={130 + row * 64} width="68" height="44" fill="#1e1e1e" stroke="#2c2c2c" strokeWidth="0.8"/>
            )))}
            {/* Ground */}
            <rect x="0" y="700" width="700" height="200" fill="#111111"/>
            <line x1="0" y1="700" x2="700" y2="700" stroke="#222" strokeWidth="2"/>
            {/* Label */}
            <text x="350" y="830" textAnchor="middle" fill="#242424" fontSize="10" fontFamily="Outfit, sans-serif" letterSpacing="6">STONECRAFT · KITWE</text>
          </svg>
        </div>

        {/* Hero content */}
        <div style={{ flex: 1, maxWidth: 1280, margin: '0 auto', width: '100%', padding: '0 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 10, paddingTop: '6rem', paddingBottom: '6rem' }}>
          <div style={{ maxWidth: 600 }}>
            <div className="section-label anim-fade-up" style={{ marginBottom: '1.5rem' }}>
              Premier Construction · Kitwe, Zambia
            </div>

            <h1 className="anim-fade-up anim-delay-1" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 5.5rem)', fontWeight: 600, lineHeight: 1.05, color: 'var(--white)', margin: '0 0 1.5rem', letterSpacing: '-0.01em' }}>
              Master<br />
              <em style={{ fontStyle: 'italic', fontWeight: 300 }}>Craftsmanship,</em><br />
              Built to Last.
            </h1>

            <p className="anim-fade-up anim-delay-2" style={{ color: 'var(--gray-400)', fontSize: '1rem', lineHeight: 1.8, margin: '0 0 2.5rem', maxWidth: 480, fontWeight: 300 }}>
              Zambia's multi-disciplinary contracting authority — delivering construction, paving, landscaping, and comprehensive renovations with uncompromising precision across the Copperbelt and beyond.
            </p>

            <div className="anim-fade-up anim-delay-3" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={() => openQuote()}>
                Request a Free Quote <IconArrow />
              </button>
              <a href="#services" className="btn-outline">
                View Services <IconChevronDown />
              </a>
            </div>

            <div className="anim-fade-up anim-delay-4" style={{ display: 'flex', gap: '2.5rem', marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--slate-light)', flexWrap: 'wrap' }}>
              {[['12+', 'Years in Zambia'], ['340+', 'Projects Completed'], ['98.4%', 'Client Satisfaction'], ['7', 'Service Disciplines']].map(([val, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 600, color: 'var(--white)', lineHeight: 1, marginBottom: '0.25rem' }}>{val}</div>
                  <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gray-500)' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={{ background: 'var(--charcoal)', padding: '6rem 2rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ marginBottom: '3.5rem' }}>
            <div className="section-label" style={{ marginBottom: '1rem' }}>What We Build</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--white)', margin: '0 0 1rem' }}>
              Stonecraft Service Portfolio
            </h2>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.92rem', lineHeight: 1.7, maxWidth: 500, margin: 0 }}>
              Six core disciplines, one standard of excellence. Each Stonecraft service is executed by specialist crews with no compromise on finish quality.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1.5px' }}>
            {visibleServices.map((svc, i) => (
              <div key={svc.id} className="service-card">
                <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
                <div style={{ color: 'var(--gray-400)', marginBottom: '0.25rem' }}>{svc.icon}</div>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
                <button className="btn-ghost book-btn" onClick={() => openQuote(svc.title)}>
                  Book Now <IconArrow />
                </button>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <button className="btn-outline" onClick={() => setShowAllServices(!showAllServices)} style={{ gap: '0.6rem' }}>
              {showAllServices ? 'Show Less' : 'View All Services'}
              <span style={{ transform: showAllServices ? 'rotate(180deg)' : 'none', display: 'inline-flex', transition: 'transform 0.2s' }}>
                <IconChevronDown />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ── ABOUT + CEO MESSAGE ── */}
      <section id="about" style={{ background: 'var(--black)', padding: '6rem 2rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="section-label" style={{ marginBottom: '3.5rem' }}>Our Foundation</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>

            {/* Left */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 600, color: 'var(--white)', margin: '0 0 1.5rem', lineHeight: 1.2 }}>
                Built on Structural<br /><em style={{ fontWeight: 300, fontStyle: 'italic' }}>Integrity &amp; Precision.</em>
              </h2>
              <p style={{ color: 'var(--gray-400)', lineHeight: 1.8, fontSize: '0.92rem', margin: '0 0 1.25rem' }}>
                Stonecraft was founded on a single operating principle: every structure we build must meet the standard we would set for our own homes. That philosophy has driven twelve years of consistent delivery across Zambia's residential, commercial, and industrial sectors.
              </p>
              <p style={{ color: 'var(--gray-400)', lineHeight: 1.8, fontSize: '0.92rem', margin: '0 0 1.25rem' }}>
                We are not a general contractor who does everything passably. We are seven specialist disciplines united under a single quality framework — construction, paving, landscaping, electrical works, interior design, fencing, and full property renovations — each executed with build-only precision.
              </p>
              <p style={{ color: 'var(--gray-400)', lineHeight: 1.8, fontSize: '0.92rem', margin: 0 }}>
                Headquartered in Kitwe, Zambia's construction heartland, Stonecraft brings local reliability with international-grade workmanship. We understand Zambian terrain, regulation, and client expectations like no imported firm can.
              </p>
              <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--slate-light)', flexWrap: 'wrap' }}>
                {[['Kitwe HQ', 'Based & Bonded'], ['Copperbelt', 'Primary Region'], ['Nationwide', 'Project Reach']].map(([t, s]) => (
                  <div key={t}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--white)', marginBottom: '0.2rem' }}>{t}</div>
                    <div style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--gray-500)' }}>{s}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — CEO */}
            <div style={{ background: 'var(--slate-dark)', border: '1px solid var(--slate-light)', padding: '2.5rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gray-500)', marginBottom: '0.5rem' }}>
                  A Message from the CEO
                </div>
                <div style={{ width: 40, height: 1, background: 'var(--gray-700)' }} />
              </div>
              <blockquote style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.05rem, 2vw, 1.2rem)', fontStyle: 'italic', fontWeight: 400, color: 'var(--gray-200)', lineHeight: 1.75, margin: '0 0 1.5rem', borderLeft: '3px solid var(--gray-700)', paddingLeft: '1.5rem' }}>
                "At Stonecraft, transparency is not a policy — it is the foundation of every client relationship. From the first site assessment to final handover, we operate with absolute openness: no hidden costs, no revised scopes without prior agreement, no work that does not meet the standard we agreed upon.
                <br /><br />
                Zambia deserves world-class construction. We have made it our mission to prove that elite craftsmanship is not an import — it is built right here, by Stonecraft hands, on every project site across this nation."
              </blockquote>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--slate-mid)', border: '1px solid var(--slate-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gray-500)" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--white)', letterSpacing: '0.04em' }}>Chief Executive Officer</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Stonecraft Construction, Kitwe</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="projects" style={{ background: 'var(--charcoal)', padding: '6rem 2rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="section-label" style={{ marginBottom: '1rem' }}>Recent Work</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 600, color: 'var(--white)', margin: 0 }}>
                Stonecraft Project Gallery
              </h2>
            </div>
            <button className="btn-outline" onClick={() => openQuote()}>Start Your Project <IconArrow /></button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(2, 260px)', gap: '4px' }}>
            {GALLERY_ITEMS.map((item, idx) => (
              <div key={item.id} className="gallery-item"
                style={{ gridColumn: idx === 0 ? 'span 1' : undefined, gridRow: idx === 0 ? 'span 2' : undefined }}>
                <GalleryPlaceholder idx={idx} />
                <div className="gallery-overlay">
                  <span className="gallery-tag">{item.tag.split(' ').slice(0, 2).join(' ')}</span>
                  <div style={{ fontSize: '0.78rem', color: 'var(--gray-300)', letterSpacing: '0.04em' }}>{item.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" style={{ background: 'var(--black)', padding: '6rem 2rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ marginBottom: '3.5rem' }}>
            <div className="section-label" style={{ marginBottom: '1rem' }}>Client Testimonials</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 600, color: 'var(--white)', margin: '0 0 0.75rem' }}>
              What Our Clients Say
            </h2>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
              Residential homeowners and commercial developers across Zambia — on the Stonecraft difference.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5px' }}>
            {REVIEWS.map((review, i) => (
              <div key={i} className="review-card">
                <div className="review-stars">
                  {Array.from({ length: review.stars }).map((_, si) => <div key={si} className="review-star" />)}
                </div>
                <blockquote>"{review.quote}"</blockquote>
                <div>
                  <div className="reviewer-name">{review.name}</div>
                  <div className="reviewer-role">{review.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTATION CTA ── */}
      <section id="contact" style={{ background: 'var(--slate-dark)', borderTop: '1px solid var(--slate-light)', borderBottom: '1px solid var(--slate-light)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'center' }}>
            <div>
              <div className="section-label" style={{ marginBottom: '1rem' }}>No Obligation</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--white)', margin: '0 0 1rem', lineHeight: 1.1 }}>
                Get an Instant<br /><em style={{ fontWeight: 300, fontStyle: 'italic' }}>Stonecraft Quotation.</em>
              </h2>
              <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', lineHeight: 1.75, margin: 0 }}>
                Describe your project scope and our specialist consultants will deliver a precise, detailed quotation within 24 hours — no hidden costs, no vague estimates.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
              <button className="btn-primary" onClick={() => openQuote()} style={{ fontSize: '0.9rem', padding: '1rem 2.5rem' }}>
                Get Instant Stonecraft Quotation <IconArrow />
              </button>
              <p style={{ color: 'var(--gray-500)', fontSize: '0.78rem', margin: 0, lineHeight: 1.6 }}>
                Or call us directly:{' '}
                <a href="tel:+260966769057" style={{ color: 'var(--gray-300)', textDecoration: 'none' }}>+260 966 769 057</a>
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.5rem' }}>
                {[
                  { icon: <IconLocation />, text: 'Kitwe, Zambia' },
                  { icon: <IconPhone />, text: '+260 966 769 057' },
                  { icon: <IconMail />, text: 'contact@stonecraftzambia.com' },
                ].map(({ icon, text }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--gray-400)', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--gray-600)', flexShrink: 0 }}>{icon}</span>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: 'var(--black)', borderTop: '1px solid var(--slate-light)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '5rem 2rem 3rem' }}>
          {/* Top block */}
          <div style={{ paddingBottom: '3.5rem', borderBottom: '1px solid var(--slate-light)', marginBottom: '3.5rem', textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 700, color: 'var(--white)', margin: '0 0 1rem', letterSpacing: '-0.02em', lineHeight: 1 }}>
              STONECRAFT
            </h2>
            <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', lineHeight: 1.75, maxWidth: 520, margin: '0 auto 2rem' }}>
              We specialize in premier construction, landscaping, and infrastructure execution across Zambia, building structures and spaces that endure. Stonecraft, for precision and quality.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {[
                { icon: <IconFacebook />, label: 'Facebook', href: '#' },
                { icon: <IconInstagram />, label: 'Instagram', href: '#' },
                { icon: <IconWhatsApp />, label: 'WhatsApp', href: 'https://wa.me/260966769057' },
                { icon: <IconYouTube />, label: 'YouTube', href: '#' },
              ].map(({ icon, label, href }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"
                  style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--slate-dark)', border: '1px solid var(--slate-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-400)', textDecoration: 'none', transition: 'border-color 0.2s, color 0.2s, background 0.2s' }}
                  onMouseEnter={e => { const t = e.currentTarget as HTMLAnchorElement; t.style.borderColor = 'var(--gray-500)'; t.style.color = 'var(--white)'; t.style.background = 'var(--slate-mid)' }}
                  onMouseLeave={e => { const t = e.currentTarget as HTMLAnchorElement; t.style.borderColor = 'var(--slate-light)'; t.style.color = 'var(--gray-400)'; t.style.background = 'var(--slate-dark)' }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Middle + bottom blocks */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', paddingBottom: '3rem', borderBottom: '1px solid var(--slate-light)', marginBottom: '2rem' }}>
            {/* Quick links */}
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gray-500)', marginBottom: '1.5rem' }}>
                Stonecraft Quick Links
              </div>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['Construction', 'Paving & Landscaping', 'Electrical Services', 'Interior Design', 'Fencing'].map(link => (
                  <a key={link} href="#services"
                    style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.88rem', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-400)')}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                    {link}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contact */}
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gray-500)', marginBottom: '1.5rem' }}>
                Contact Stonecraft
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { icon: <IconLocation />, text: 'Kitwe, Zambia', href: '#' },
                  { icon: <IconPhone />, text: '+260 966 769 057', href: 'tel:+260966769057' },
                  { icon: <IconMail />, text: 'contact@stonecraftzambia.com', href: 'mailto:contact@stonecraftzambia.com' },
                ].map(({ icon, text, href }) => (
                  <a key={text} href={href}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.88rem', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-400)')}>
                    <span style={{ color: 'var(--gray-600)', flexShrink: 0 }}>{icon}</span>
                    {text}
                  </a>
                ))}
              </div>
            </div>

            {/* Services tags */}
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gray-500)', marginBottom: '1.5rem' }}>
                Our Services
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {SERVICES.map(s => (
                  <span key={s.id} style={{ background: 'var(--slate-dark)', border: '1px solid var(--slate-light)', color: 'var(--gray-400)', fontSize: '0.72rem', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '0.3rem 0.7rem' }}>
                    {s.title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <p style={{ color: 'var(--gray-700)', fontSize: '0.78rem', margin: 0 }}>
              © {new Date().getFullYear()} Stonecraft Construction. All rights reserved. Kitwe, Zambia.
            </p>
            <p style={{ color: 'var(--gray-700)', fontSize: '0.78rem', margin: 0 }}>
              Precision. Integrity. Craftsmanship.
            </p>
          </div>
        </div>
      </footer>

      {/* ── FLOATING BUTTONS ── */}
      <div className="float-btn-group">
        <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer"
          className="float-btn float-btn-ig" aria-label="Follow Stonecraft on Instagram" title="Instagram">
          <IconInstagram />
        </a>
        <a href="https://wa.me/260966769057" target="_blank" rel="noopener noreferrer"
          className="float-btn float-btn-wa" aria-label="Chat with Stonecraft on WhatsApp" title="WhatsApp">
          <IconWhatsApp />
        </a>
      </div>

      {/* ── MODAL ── */}
      {quoteOpen && <QuotationModal service={quoteService} onClose={() => setQuoteOpen(false)} />}
    </div>
  )
}
