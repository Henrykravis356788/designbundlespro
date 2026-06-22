import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const features = [
  {
    icon: '⚡',
    title: 'Instant Download',
    desc: 'Get your files immediately after purchase. No waiting, no delays.',
  },
  {
    icon: '📄',
    title: 'Commercial License',
    desc: 'Use in Etsy products, POD services, and small business projects.',
  },
  {
    icon: '📦',
    title: 'Bulk Bundle Offers',
    desc: 'Massive value packs with hundreds of designs at unbeatable prices.',
  },
  {
    icon: '🎨',
    title: 'Custom Design',
    desc: 'Need something unique? We create custom designs tailored to your brand.',
  },
]

const bundlePreview = [
  {
    name: 'Starter Bundle',
    price: '$10',
    count: '50+ Files',
    color: 'from-amber-900/30 to-yellow-900/20',
    tag: 'Best for Beginners',
  },
  {
    name: 'Business Bundle',
    price: '$25',
    count: '200+ Files',
    color: 'from-yellow-800/40 to-amber-700/30',
    tag: 'Most Popular',
    highlight: true,
  },
  {
    name: 'Premium Bundle',
    price: '$40',
    count: '500+ Files',
    color: 'from-amber-700/40 to-yellow-600/20',
    tag: 'Best Value',
  },
]

const galleryPreview = [
  { label: 'Floral SVG', color: '#4a1a2e', accent: '#e91e8c' },
  { label: 'Wedding Design', color: '#1a1a2e', accent: '#9c6fdf' },
  { label: 'Christmas Bundle', color: '#1a2e1a', accent: '#22c55e' },
  { label: 'Islamic Design', color: '#1a2a2e', accent: '#06b6d4' },
  { label: 'Typography', color: '#2e1a2e', accent: '#a855f7' },
  { label: 'Animal SVG', color: '#2e2010', accent: '#f97316' },
]

function HomePage() {
  return (
    <main style={{ paddingTop: '64px' }}>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden flex flex-col items-center justify-center text-center px-4"
        style={{
          minHeight: '92vh',
          background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 70%), #0a0a0a',
        }}
      >
        {/* Background decorations */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(212,175,55,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(212,175,55,0.04) 0%, transparent 50%)',
          }}
        />

        {/* Badge */}
        <div className="badge-gold mb-6 animate-[fadeInUp_0.5s_ease_forwards]">
          ✦ Premium Digital Design Marketplace ✦
        </div>

        {/* Brand name */}
        <h1
          className="gold-text-shimmer mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
            fontWeight: '900',
            lineHeight: '1.1',
            animation: 'fadeInUp 0.6s ease 0.1s both',
          }}
        >
          DesignBundlesPro
        </h1>

        {/* Tagline */}
        <p
          className="max-w-2xl mx-auto mb-8"
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            color: '#aaa',
            lineHeight: '1.6',
            animation: 'fadeInUp 0.6s ease 0.2s both',
          }}
        >
          Premium SVG, PNG, EPS &amp; PDF Design Files for{' '}
          <span style={{ color: '#d4af37' }}>Etsy Sellers</span>,{' '}
          POD Businesses &amp; Crafters
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-wrap gap-4 justify-center mb-12"
          style={{ animation: 'fadeInUp 0.6s ease 0.3s both' }}
        >
          <Link
            to="/bundles"
            className="btn-gold px-8 py-3.5 rounded-lg text-sm font-bold no-underline inline-block"
          >
            Browse Bundles
          </Link>
          <Link
            to="/license"
            className="btn-outline-gold px-8 py-3.5 rounded-lg text-sm inline-block no-underline"
          >
            Buy License
          </Link>
          <Link
            to="/custom-order"
            className="px-8 py-3.5 rounded-lg text-sm inline-block no-underline font-medium transition-all duration-200"
            style={{
              background: '#1a1a1a',
              border: '1px solid #2a2a2a',
              color: '#ccc',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#d4af37'
              e.currentTarget.style.color = '#d4af37'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#2a2a2a'
              e.currentTarget.style.color = '#ccc'
            }}
          >
            Custom Order
          </Link>
        </div>

        {/* Stats */}
        <div
          className="flex flex-wrap gap-8 justify-center"
          style={{ animation: 'fadeInUp 0.6s ease 0.4s both' }}
        >
          {[
            { num: '500+', label: 'Design Files' },
            { num: '3', label: 'Bundle Tiers' },
            { num: '100%', label: 'Commercial Use' },
            { num: '4', label: 'File Formats' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-2xl font-bold gold-text"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {s.num}
              </div>
              <div className="text-xs" style={{ color: '#666', letterSpacing: '0.05em' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          style={{ animation: 'float 2s ease-in-out infinite', color: '#d4af37', opacity: 0.6 }}
        >
          ↓
        </div>
      </section>

      {/* ── FILE FORMATS STRIP ── */}
      <div
        className="py-4 overflow-hidden"
        style={{ background: '#111', borderTop: '1px solid #1e1e1e', borderBottom: '1px solid #1e1e1e' }}
      >
        <div className="flex gap-12 justify-center items-center flex-wrap px-4">
          {['SVG', 'PNG', 'EPS', 'PDF', 'DXF', 'AI'].map((fmt) => (
            <span
              key={fmt}
              className="text-sm font-bold tracking-widest"
              style={{ color: '#d4af37', opacity: 0.7 }}
            >
              {fmt}
            </span>
          ))}
          <span style={{ color: '#333' }}>|</span>
          <span className="text-xs" style={{ color: '#555' }}>
            All formats included in every bundle
          </span>
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="badge-gold inline-block mb-4">Why Choose Us</div>
            <h2
              className="gold-text"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                fontWeight: '700',
              }}
            >
              Everything You Need to Succeed
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="card-luxury rounded-xl p-6 text-center"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3
                  className="font-bold mb-2"
                  style={{ color: '#d4af37', fontFamily: "'Playfair Display', serif", fontSize: '1.1rem' }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#777' }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BUNDLES PREVIEW ── */}
      <section
        className="py-24 px-4"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 70%), #0d0d0d' }}
        id="bundles"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="badge-gold inline-block mb-4">Design Bundles</div>
            <h2
              className="gold-text mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                fontWeight: '700',
              }}
            >
              Choose Your Bundle
            </h2>
            <p style={{ color: '#666', maxWidth: '500px', margin: '0 auto' }}>
              From starter kits to premium collections — all with instant download and commercial license.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {bundlePreview.map((b) => (
              <div
                key={b.name}
                className={`card-luxury rounded-xl overflow-hidden relative ${b.highlight ? 'ring-1 ring-yellow-500/50' : ''}`}
              >
                {b.highlight && (
                  <div
                    className="absolute top-0 left-0 right-0 py-1.5 text-center text-xs font-bold tracking-widest"
                    style={{ background: 'linear-gradient(90deg, #b8860b, #d4af37)', color: '#0a0a0a' }}
                  >
                    ★ MOST POPULAR ★
                  </div>
                )}
                {/* Preview */}
                <div
                  className={`h-48 bg-gradient-to-br ${b.color} flex items-center justify-center ${b.highlight ? 'mt-7' : ''}`}
                  style={{ borderBottom: '1px solid #2a2a2a' }}
                >
                  <div className="text-center">
                    <div className="price-tag text-5xl font-black">{b.price}</div>
                    <div className="text-sm mt-1" style={{ color: '#d4af37', opacity: 0.7 }}>
                      {b.count}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="badge-gold text-xs mb-3">{b.tag}</div>
                  <h3
                    className="font-bold text-lg mb-2"
                    style={{ color: '#e8e8e8', fontFamily: "'Playfair Display', serif" }}
                  >
                    {b.name}
                  </h3>
                  <p className="text-xs mb-4" style={{ color: '#555' }}>
                    SVG • PNG • EPS • PDF • Commercial License Included
                  </p>
                  <Link
                    to="/bundles"
                    className="block text-center py-2.5 rounded-lg text-sm font-semibold no-underline transition-all duration-200 btn-outline-gold"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/bundles"
              className="btn-gold px-10 py-3.5 rounded-lg text-sm font-bold no-underline inline-block"
            >
              View All Bundles & Buy Now
            </Link>
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="badge-gold inline-block mb-4">Design Gallery</div>
            <h2
              className="gold-text mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                fontWeight: '700',
              }}
            >
              Preview Our Designs
            </h2>
            <p style={{ color: '#666', maxWidth: '500px', margin: '0 auto' }}>
              A glimpse of our premium design library. 50+ categories available.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
            {galleryPreview.map((g) => (
              <div key={g.label} className="gallery-item rounded-xl overflow-hidden aspect-square relative">
                <div
                  className="gallery-placeholder w-full h-full flex items-center justify-center"
                  style={{ background: g.color }}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">🎨</div>
                    <div
                      className="text-xs font-semibold"
                      style={{ color: g.accent, letterSpacing: '0.05em' }}
                    >
                      {g.label}
                    </div>
                  </div>
                </div>
                <div className="gallery-watermark">
                  <span>DesignBundlesPro Preview</span>
                </div>
                <div
                  className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)' }}
                >
                  <div className="p-3 w-full">
                    <p className="text-xs font-semibold" style={{ color: '#d4af37' }}>
                      {g.label}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/gallery"
              className="btn-outline-gold px-10 py-3.5 rounded-lg text-sm font-bold no-underline inline-block"
            >
              View Full Gallery (50+ Designs)
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        className="py-24 px-4"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="badge-gold inline-block mb-4">How It Works</div>
          <h2
            className="gold-text mb-14"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              fontWeight: '700',
            }}
          >
            Simple 4-Step Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            {[
              { step: '01', label: 'Browse Bundles', icon: '🗂️' },
              { step: '02', label: 'Click Buy on Gumroad', icon: '🛒' },
              { step: '03', label: 'Complete Payment', icon: '💳' },
              { step: '04', label: 'Instant Download', icon: '⬇️' },
            ].map((s, i) => (
              <div key={s.step} className="relative">
                {i < 3 && (
                  <div
                    className="hidden sm:block absolute top-8 left-[60%] w-[80%] h-px"
                    style={{ background: 'linear-gradient(90deg, #d4af37, transparent)' }}
                  />
                )}
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl"
                  style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}
                >
                  {s.icon}
                </div>
                <div className="text-xs font-bold tracking-widest mb-1" style={{ color: '#d4af37' }}>
                  {s.step}
                </div>
                <p className="text-sm font-medium" style={{ color: '#ccc' }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="py-20 px-4 text-center relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1a1200 0%, #0a0a0a 50%, #1a1200 100%)',
          borderTop: '1px solid #2a2000',
          borderBottom: '1px solid #2a2000',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.08) 0%, transparent 70%)',
          }}
        />
        <div className="relative max-w-2xl mx-auto">
          <h2
            className="gold-text mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              fontWeight: '700',
            }}
          >
            Ready to Elevate Your Designs?
          </h2>
          <p className="mb-8 text-base" style={{ color: '#888' }}>
            Join thousands of Etsy sellers and POD businesses using our premium design bundles.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/bundles"
              className="btn-gold px-10 py-4 rounded-lg text-sm font-bold no-underline inline-block"
            >
              Get Started Now
            </Link>
            <Link
              to="/custom-order"
              className="btn-outline-gold px-10 py-4 rounded-lg text-sm inline-block no-underline"
            >
              Request Custom Design
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
