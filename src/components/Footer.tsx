import { Link } from '@tanstack/react-router'

export default function Footer() {
  return (
    <footer style={{ background: '#0a0a0a', borderTop: '1px solid #1e1e1e' }}>
      {/* Gold divider */}
      <div className="gold-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3
              className="text-xl font-bold gold-text mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              DesignBundlesPro
            </h3>
            <p className="text-sm mb-4" style={{ color: '#666', lineHeight: '1.7' }}>
              Premium SVG, PNG, EPS &amp; PDF Design Files for Etsy Sellers, POD businesses, and crafters.
            </p>
            <div className="flex gap-3 mt-4">
              {/* Social icons */}
              {[
                { label: 'Pinterest', icon: 'P' },
                { label: 'Instagram', icon: 'IG' },
                { label: 'Etsy', icon: 'E' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  title={s.label}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200"
                  style={{
                    background: '#1a1a1a',
                    border: '1px solid #2a2a2a',
                    color: '#888',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#d4af37'
                    e.currentTarget.style.color = '#d4af37'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#2a2a2a'
                    e.currentTarget.style.color = '#888'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: '#d4af37' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', to: '/' },
                { label: 'Design Bundles', to: '/bundles' },
                { label: 'Preview Gallery', to: '/gallery' },
                { label: 'License Info', to: '/license' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm no-underline transition-colors duration-200"
                    style={{ color: '#666' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#d4af37')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#666')}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: '#d4af37' }}
            >
              Products
            </h4>
            <ul className="space-y-2">
              {[
                'Starter Bundle — $10',
                'Business Bundle — $25',
                'Premium Bundle — $40',
                'Custom Order',
                'Commercial License',
              ].map((item) => (
                <li key={item}>
                  <span className="text-sm" style={{ color: '#666' }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: '#d4af37' }}
            >
              Contact Us
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/8801796297576"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm no-underline transition-colors duration-200"
                style={{ color: '#666' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#d4af37')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#666')}
              >
                <span>📱</span>
                <span>+880 1796 297576</span>
              </a>
              <a
                href="mailto:designbundlespro@gmail.com"
                className="flex items-center gap-2 text-sm no-underline transition-colors duration-200"
                style={{ color: '#666' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#d4af37')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#666')}
              >
                <span>✉️</span>
                <span>designbundlespro@gmail.com</span>
              </a>
              <Link
                to="/custom-order"
                className="flex items-center gap-2 text-sm no-underline transition-colors duration-200"
                style={{ color: '#666' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#d4af37')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#666')}
              >
                <span>🎨</span>
                <span>Custom Order Request</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-divider mt-12 mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs" style={{ color: '#444' }}>
          <p>© {new Date().getFullYear()} DesignBundlesPro. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/license" className="no-underline transition-colors" style={{ color: '#444' }}>
              License Terms
            </Link>
            <a href="#" className="no-underline transition-colors" style={{ color: '#444' }}>
              Privacy Policy
            </a>
            <a href="#" className="no-underline transition-colors" style={{ color: '#444' }}>
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
