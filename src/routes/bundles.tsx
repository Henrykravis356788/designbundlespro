import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/bundles')({
  component: BundlesPage,
})

const bundles = [
  {
    id: 'starter',
    name: 'Starter Bundle',
    price: '$10',
    tagline: 'Perfect for beginners & hobbyists',
    badge: 'Best for Beginners',
    count: '50+ Design Files',
    gumroadUrl: 'https://gumroad.com',
    color: 'from-amber-950/60 to-yellow-950/40',
    borderColor: '#3a2800',
    features: [
      '50+ unique design files',
      'SVG, PNG, EPS & PDF formats',
      'Commercial license included',
      'Etsy products allowed',
      'POD use allowed',
      'Instant download',
      'Email support',
    ],
    categories: ['Floral', 'Typography', 'Minimal'],
  },
  {
    id: 'business',
    name: 'Business Bundle',
    price: '$25',
    tagline: 'Most popular choice for sellers',
    badge: '★ Most Popular',
    count: '200+ Design Files',
    gumroadUrl: 'https://gumroad.com',
    color: 'from-yellow-900/70 to-amber-800/50',
    borderColor: '#d4af37',
    featured: true,
    features: [
      '200+ unique design files',
      'SVG, PNG, EPS & PDF formats',
      'Commercial license included',
      'Etsy products allowed',
      'POD & print-on-demand use',
      'Small business use',
      'Instant download',
      'Priority email support',
      'Free updates for 6 months',
    ],
    categories: ['Floral', 'Wedding', 'Christmas', 'Typography', 'Animals'],
  },
  {
    id: 'premium',
    name: 'Premium Bundle',
    price: '$40',
    tagline: 'The ultimate design collection',
    badge: 'Best Value',
    count: '500+ Design Files',
    gumroadUrl: 'https://gumroad.com',
    color: 'from-amber-800/60 to-yellow-700/40',
    borderColor: '#7a5a00',
    features: [
      '500+ unique design files',
      'SVG, PNG, EPS & PDF formats',
      'Full commercial license',
      'Etsy products allowed',
      'Unlimited POD use',
      'Client work allowed',
      'Bulk commercial projects',
      'Instant download',
      'Priority support',
      'Lifetime updates',
      'Bonus: Islamic & Wedding packs',
    ],
    categories: ['Floral', 'Wedding', 'Christmas', 'Islamic', 'Typography', 'Animals', 'Nature', 'Abstract'],
  },
]

const formatIcons: Record<string, string> = {
  SVG: '🔷',
  PNG: '🖼️',
  EPS: '📐',
  PDF: '📄',
}

function BundlesPage() {
  return (
    <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
      {/* Header */}
      <section
        className="py-20 px-4 text-center relative"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%), #0a0a0a',
        }}
      >
        <div className="badge-gold inline-block mb-4">Premium Collections</div>
        <h1
          className="gold-text mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '800',
          }}
        >
          Design Bundles
        </h1>
        <p className="max-w-xl mx-auto" style={{ color: '#777', fontSize: '1.05rem' }}>
          Every bundle includes SVG, PNG, EPS &amp; PDF formats with a commercial license — instant download after payment.
        </p>

        {/* Format badges */}
        <div className="flex gap-4 justify-center flex-wrap mt-8">
          {Object.entries(formatIcons).map(([fmt, icon]) => (
            <div
              key={fmt}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold"
              style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#d4af37' }}
            >
              <span>{icon}</span>
              <span>{fmt}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="gold-divider" />

      {/* Bundle Cards */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {bundles.map((bundle) => (
              <div
                key={bundle.id}
                className="rounded-2xl overflow-hidden relative flex flex-col"
                style={{
                  background: '#111',
                  border: `1px solid ${bundle.featured ? '#d4af37' : '#2a2a2a'}`,
                  boxShadow: bundle.featured ? '0 0 40px rgba(212,175,55,0.12)' : 'none',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.boxShadow = '0 16px 50px rgba(212,175,55,0.18)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = bundle.featured ? '0 0 40px rgba(212,175,55,0.12)' : 'none'
                }}
              >
                {bundle.featured && (
                  <div
                    className="py-2 text-center text-xs font-bold tracking-widest uppercase"
                    style={{ background: 'linear-gradient(90deg, #b8860b, #d4af37, #b8860b)', color: '#0a0a0a' }}
                  >
                    ★ Most Popular Choice ★
                  </div>
                )}

                {/* Preview area */}
                <div
                  className={`bg-gradient-to-br ${bundle.color} p-8 text-center`}
                  style={{ borderBottom: `1px solid ${bundle.borderColor}` }}
                >
                  <div className="badge-gold text-xs mb-3">{bundle.badge}</div>
                  <div
                    className="price-tag font-black mb-1"
                    style={{ fontSize: 'clamp(3rem, 8vw, 4rem)' }}
                  >
                    {bundle.price}
                  </div>
                  <p className="text-xs font-semibold tracking-wider" style={{ color: '#d4af37', opacity: 0.8 }}>
                    {bundle.count}
                  </p>
                  <p className="text-xs mt-2" style={{ color: '#666' }}>
                    {bundle.tagline}
                  </p>
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col flex-1">
                  <h2
                    className="font-bold text-xl mb-4"
                    style={{ color: '#e8e8e8', fontFamily: "'Playfair Display', serif" }}
                  >
                    {bundle.name}
                  </h2>

                  {/* Features */}
                  <ul className="space-y-2 mb-6 flex-1">
                    {bundle.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm" style={{ color: '#aaa' }}>
                        <span style={{ color: '#d4af37', flexShrink: 0, marginTop: '2px' }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Categories */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#555' }}>
                      Includes Categories:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {bundle.categories.map((cat) => (
                        <span
                          key={cat}
                          className="px-2 py-0.5 rounded text-xs"
                          style={{ background: '#1e1e1e', border: '1px solid #2a2a2a', color: '#888' }}
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Buy Button */}
                  <a
                    href={bundle.gumroadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block text-center py-3.5 rounded-xl text-sm font-bold no-underline transition-all duration-200 ${
                      bundle.featured ? 'btn-gold' : 'btn-outline-gold'
                    }`}
                  >
                    Buy on Gumroad — {bundle.price}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* License note */}
      <section
        className="py-12 px-4"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a' }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm" style={{ color: '#666' }}>
            🔒 All bundles include a{' '}
            <span style={{ color: '#d4af37' }}>Basic Commercial License</span>. Need unlimited commercial use or client
            work rights?{' '}
            <a href="/license" className="no-underline" style={{ color: '#d4af37', textDecoration: 'underline' }}>
              Upgrade to Full Commercial License →
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}
