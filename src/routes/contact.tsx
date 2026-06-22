import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  return (
    <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
      {/* Header */}
      <section
        className="py-20 px-4 text-center"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%), #0a0a0a',
        }}
      >
        <div className="badge-gold inline-block mb-4">Get In Touch</div>
        <h1
          className="gold-text mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '800',
          }}
        >
          Contact Us
        </h1>
        <p className="max-w-xl mx-auto" style={{ color: '#777' }}>
          Have questions about our bundles, licensing, or need a custom design? We're here to help.
        </p>
      </section>

      <div className="gold-divider" />

      {/* Contact Cards */}
      <section className="py-20 px-4 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {/* WhatsApp */}
            <a
              href="https://wa.me/8801796297576"
              target="_blank"
              rel="noopener noreferrer"
              className="card-luxury rounded-2xl p-8 text-center no-underline group block"
            >
              <div className="text-5xl mb-4">📱</div>
              <h3
                className="font-bold text-lg mb-2"
                style={{ color: '#d4af37', fontFamily: "'Playfair Display', serif" }}
              >
                WhatsApp
              </h3>
              <p className="text-sm mb-3" style={{ color: '#888' }}>
                Chat with us directly for fast responses
              </p>
              <p className="font-semibold text-sm" style={{ color: '#e8e8e8' }}>
                +880 1796 297576
              </p>
              <div
                className="mt-4 py-2 px-4 rounded-lg text-xs font-semibold inline-block"
                style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#22c55e' }}
              >
                Click to Chat
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:designbundlespro@gmail.com"
              className="card-luxury rounded-2xl p-8 text-center no-underline group block"
            >
              <div className="text-5xl mb-4">✉️</div>
              <h3
                className="font-bold text-lg mb-2"
                style={{ color: '#d4af37', fontFamily: "'Playfair Display', serif" }}
              >
                Email Us
              </h3>
              <p className="text-sm mb-3" style={{ color: '#888' }}>
                For detailed inquiries & license questions
              </p>
              <p className="font-semibold text-xs break-all" style={{ color: '#e8e8e8' }}>
                designbundlespro@gmail.com
              </p>
              <div
                className="mt-4 py-2 px-4 rounded-lg text-xs font-semibold inline-block"
                style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', color: '#d4af37' }}
              >
                Send Email
              </div>
            </a>

            {/* Custom Order */}
            <Link
              to="/custom-order"
              className="card-luxury rounded-2xl p-8 text-center no-underline group block"
            >
              <div className="text-5xl mb-4">🎨</div>
              <h3
                className="font-bold text-lg mb-2"
                style={{ color: '#d4af37', fontFamily: "'Playfair Display', serif" }}
              >
                Custom Order
              </h3>
              <p className="text-sm mb-3" style={{ color: '#888' }}>
                Request a unique design tailored to your brand
              </p>
              <p className="font-semibold text-sm" style={{ color: '#e8e8e8' }}>
                Fill out our form
              </p>
              <div
                className="mt-4 py-2 px-4 rounded-lg text-xs font-semibold inline-block"
                style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', color: '#d4af37' }}
              >
                Start Request
              </div>
            </Link>
          </div>

          {/* Social Media */}
          <div
            className="p-8 rounded-2xl text-center"
            style={{ background: '#111', border: '1px solid #2a2a2a' }}
          >
            <h2
              className="font-bold text-xl mb-2"
              style={{ color: '#e8e8e8', fontFamily: "'Playfair Display', serif" }}
            >
              Follow Us
            </h2>
            <p className="text-sm mb-8" style={{ color: '#666' }}>
              Stay updated with new design releases and special offers
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              {[
                { name: 'Pinterest', icon: '📌', color: '#e60023', desc: '@designbundlespro' },
                { name: 'Instagram', icon: '📸', color: '#e1306c', desc: '@designbundlespro' },
                { name: 'Etsy Shop', icon: '🛍️', color: '#f56400', desc: 'DesignBundlesPro' },
                { name: 'Facebook', icon: '👥', color: '#1877f2', desc: 'DesignBundlesPro' },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="flex items-center gap-3 px-5 py-3 rounded-xl no-underline transition-all duration-200"
                  style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = social.color
                    e.currentTarget.style.boxShadow = `0 0 16px ${social.color}30`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#2a2a2a'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <span className="text-xl">{social.icon}</span>
                  <div className="text-left">
                    <p className="text-xs font-bold" style={{ color: '#e8e8e8' }}>
                      {social.name}
                    </p>
                    <p className="text-xs" style={{ color: '#555' }}>
                      {social.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Response time */}
          <div className="mt-8 text-center">
            <p className="text-xs" style={{ color: '#444' }}>
              ⏱ We typically respond within{' '}
              <span style={{ color: '#d4af37' }}>2–4 hours</span> on business days (Sun–Thu, 9am–9pm BST)
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
