import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/license')({
  component: LicensePage,
})

const basicFeatures = [
  'Personal & hobby use',
  'Small business use (under $10k/yr revenue)',
  'Etsy shop products',
  'Print-on-demand (POD) platforms',
  'Up to 500 end products per design',
  'Physical & digital products',
  'Social media & promotional use',
]

const commercialFeatures = [
  'Everything in Basic License',
  'Unlimited commercial use',
  'Client work & freelance projects',
  'Large business use (no revenue cap)',
  'Unlimited end products per design',
  'Sell to multiple clients',
  'Agency & studio use',
  'Sub-licensing to single client',
  'Mass production (printing, manufacturing)',
]

const restrictions = [
  {
    icon: '🚫',
    title: 'No Reselling Original Files',
    desc: 'You may not resell, redistribute, or share the original design files as-is.',
  },
  {
    icon: '🚫',
    title: 'No Redistribution',
    desc: 'Do not upload, share, or transfer files to third parties or shared platforms.',
  },
  {
    icon: '🚫',
    title: 'No Marketplace Uploads',
    desc: 'Original files may not be uploaded to design marketplaces (Creative Market, Design Bundles, etc.).',
  },
  {
    icon: '🚫',
    title: 'No Claiming Ownership',
    desc: 'You may not claim original authorship or copyright of the purchased files.',
  },
]

function LicensePage() {
  return (
    <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
      {/* Header */}
      <section
        className="py-20 px-4 text-center"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%), #0a0a0a',
        }}
      >
        <div className="badge-gold inline-block mb-4">License Information</div>
        <h1
          className="gold-text mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '800',
          }}
        >
          Usage License
        </h1>
        <p className="max-w-xl mx-auto" style={{ color: '#777' }}>
          Every purchase includes a Basic Commercial License. Upgrade to Full Commercial License for unlimited use, client work, and agency projects.
        </p>
      </section>

      <div className="gold-divider" />

      {/* License cards */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Basic */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: '#111', border: '1px solid #2a2a2a' }}
          >
            <div
              className="py-6 px-8 text-center"
              style={{ background: '#161610', borderBottom: '1px solid #2a2a2a' }}
            >
              <div className="text-3xl mb-3">📄</div>
              <h2
                className="font-bold text-xl mb-1"
                style={{ color: '#e8e8e8', fontFamily: "'Playfair Display', serif" }}
              >
                Basic License
              </h2>
              <div
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1"
                style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', color: '#d4af37' }}
              >
                Included with every purchase
              </div>
              <div className="mt-4 text-2xl font-bold" style={{ color: '#d4af37' }}>
                FREE
              </div>
              <p className="text-xs mt-1" style={{ color: '#555' }}>
                Included with all bundles
              </p>
            </div>
            <div className="p-8">
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#555' }}>
                What's allowed:
              </p>
              <ul className="space-y-3">
                {basicFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm" style={{ color: '#aaa' }}>
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5"
                      style={{ background: 'rgba(212,175,55,0.12)', color: '#d4af37' }}
                    >
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/bundles"
                className="block mt-8 py-3 text-center rounded-xl text-sm btn-outline-gold no-underline font-semibold"
              >
                Get a Bundle (includes this license)
              </Link>
            </div>
          </div>

          {/* Full Commercial */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: '#111',
              border: '1px solid #d4af37',
              boxShadow: '0 0 40px rgba(212,175,55,0.1)',
            }}
          >
            <div
              className="py-6 px-8 text-center"
              style={{
                background: 'linear-gradient(135deg, #1e1400, #111)',
                borderBottom: '1px solid #3a2800',
              }}
            >
              <div className="text-3xl mb-3">⭐</div>
              <h2
                className="font-bold text-xl mb-1 gold-text"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Full Commercial License
              </h2>
              <div
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1"
                style={{ background: 'rgba(212,175,55,0.15)', border: '1px solid #d4af37', color: '#d4af37' }}
              >
                Paid Upgrade
              </div>
              <div className="mt-4 price-tag text-2xl font-bold">Contact for Pricing</div>
              <p className="text-xs mt-1" style={{ color: '#555' }}>
                Available as bundle add-on
              </p>
            </div>
            <div className="p-8">
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#555' }}>
                Everything in Basic, plus:
              </p>
              <ul className="space-y-3">
                {commercialFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm" style={{ color: '#aaa' }}>
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5"
                      style={{ background: 'rgba(212,175,55,0.2)', color: '#d4af37' }}
                    >
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="mailto:designbundlespro@gmail.com?subject=Full Commercial License Inquiry"
                className="block mt-8 py-3 text-center rounded-xl text-sm btn-gold no-underline font-bold"
              >
                Inquire About Upgrade
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Restrictions */}
      <section
        className="py-16 px-4"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2
              className="font-bold text-2xl mb-2"
              style={{ color: '#e8e8e8', fontFamily: "'Playfair Display', serif" }}
            >
              License Restrictions
            </h2>
            <p className="text-sm" style={{ color: '#666' }}>
              The following actions are prohibited under both license tiers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {restrictions.map((r) => (
              <div
                key={r.title}
                className="flex items-start gap-4 p-5 rounded-xl"
                style={{ background: '#111', border: '1px solid #2a2a2a' }}
              >
                <span className="text-xl flex-shrink-0">{r.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm mb-1" style={{ color: '#e8e8e8' }}>
                    {r.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: '#666' }}>
                    {r.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 pb-24">
        <div className="max-w-3xl mx-auto">
          <h2
            className="font-bold text-2xl mb-8 text-center"
            style={{ color: '#e8e8e8', fontFamily: "'Playfair Display', serif" }}
          >
            License FAQ
          </h2>
          <div className="space-y-4">
            {[
              {
                q: 'Can I use designs in my Etsy shop?',
                a: 'Yes! The Basic License (included free) allows use in Etsy products. You can use designs on items you sell in your shop.',
              },
              {
                q: 'Are POD platforms (Printful, Printify, Redbubble) allowed?',
                a: 'Yes, both Basic and Full Commercial licenses allow POD use. The Basic License allows up to 500 end products per design.',
              },
              {
                q: 'Can I use the designs for client work?',
                a: 'Client work requires the Full Commercial License. Contact us to upgrade.',
              },
              {
                q: 'What file formats are included?',
                a: 'Every bundle includes SVG, PNG, EPS, and PDF formats for maximum compatibility across design tools.',
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="p-5 rounded-xl"
                style={{ background: '#111', border: '1px solid #2a2a2a' }}
              >
                <h3 className="font-semibold text-sm mb-2" style={{ color: '#d4af37' }}>
                  {faq.q}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#777' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
