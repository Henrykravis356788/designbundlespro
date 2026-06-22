import { Link } from '@tanstack/react-router'
import { useState } from 'react'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Bundles', to: '/bundles' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'License', to: '/license' },
  { label: 'Custom Order', to: '/custom-order' },
  { label: 'Contact', to: '/contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav
      className="nav-blur fixed top-0 left-0 right-0 z-50"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline">
            <span
              className="text-xl font-bold gold-text"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '0.02em' }}
            >
              DesignBundlesPro
            </span>
            <span style={{ color: '#d4af37', fontSize: '0.5rem' }}>✦</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 no-underline"
                style={{ color: '#aaa', letterSpacing: '0.03em' }}
                activeProps={{ style: { color: '#d4af37' } }}
                inactiveProps={{}}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#d4af37')}
                onMouseLeave={(e) => {
                  const isActive = window.location.pathname === link.to
                  e.currentTarget.style.color = isActive ? '#d4af37' : '#aaa'
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="#bundles"
              className="ml-3 px-4 py-2 rounded-md text-sm btn-gold no-underline"
              style={{ borderRadius: '6px' }}
            >
              Buy Now
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                background: '#d4af37',
                transform: open ? 'rotate(45deg) translate(5px, 5px)' : 'none',
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                background: '#d4af37',
                opacity: open ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                background: '#d4af37',
                transform: open ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden px-4 pb-4"
          style={{ borderTop: '1px solid #2a2a2a', background: 'rgba(10,10,10,0.98)' }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="block px-3 py-3 text-sm font-medium no-underline"
              style={{ color: '#aaa', borderBottom: '1px solid #1a1a1a' }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/bundles"
            className="block mt-3 px-4 py-3 rounded-md text-sm btn-gold text-center no-underline"
          >
            Buy Now
          </a>
        </div>
      )}
    </nav>
  )
}
