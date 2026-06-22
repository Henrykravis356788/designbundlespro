import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/custom-order')({
  component: CustomOrderPage,
})

type FormState = 'idle' | 'submitting' | 'success' | 'error'

function CustomOrderPage() {
  const [status, setStatus] = useState<FormState>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    try {
      const form = e.currentTarget
      const data = new FormData(form)
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      })
      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
      {/* Header */}
      <section
        className="py-20 px-4 text-center"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%), #0a0a0a',
        }}
      >
        <div className="badge-gold inline-block mb-4">Bespoke Designs</div>
        <h1
          className="gold-text mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '800',
          }}
        >
          Custom Order
        </h1>
        <p className="max-w-xl mx-auto" style={{ color: '#777' }}>
          Need something unique? Tell us about your project and we'll create a custom design tailored to your exact needs.
        </p>
      </section>

      <div className="gold-divider" />

      {/* Form + Info */}
      <section className="py-20 px-4 pb-24">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Info sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div
              className="p-6 rounded-xl"
              style={{ background: '#111', border: '1px solid #2a2a2a' }}
            >
              <h3
                className="font-bold text-lg mb-4 gold-text"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Why Choose Custom?
              </h3>
              <ul className="space-y-3">
                {[
                  '100% unique to your brand',
                  'Your exact style & colors',
                  'Multiple revision rounds',
                  'All formats included',
                  'Full commercial rights',
                  'Fast turnaround (3–5 days)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm" style={{ color: '#888' }}>
                    <span style={{ color: '#d4af37', flexShrink: 0 }}>✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="p-6 rounded-xl"
              style={{ background: '#111', border: '1px solid #2a2a2a' }}
            >
              <h3
                className="font-semibold text-sm mb-3 uppercase tracking-wider"
                style={{ color: '#d4af37' }}
              >
                Quick Contact
              </h3>
              <a
                href="https://wa.me/8801796297576"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-2.5 px-4 rounded-lg no-underline transition-all duration-200 mb-2"
                style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#aaa', fontSize: '0.8rem' }}
              >
                <span className="text-lg">📱</span>
                <div>
                  <p className="font-semibold text-xs" style={{ color: '#d4af37' }}>WhatsApp</p>
                  <p style={{ color: '#888' }}>+880 1796 297576</p>
                </div>
              </a>
              <a
                href="mailto:designbundlespro@gmail.com"
                className="flex items-center gap-3 py-2.5 px-4 rounded-lg no-underline transition-all duration-200"
                style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#aaa', fontSize: '0.8rem' }}
              >
                <span className="text-lg">✉️</span>
                <div>
                  <p className="font-semibold text-xs" style={{ color: '#d4af37' }}>Email</p>
                  <p style={{ color: '#888' }}>designbundlespro@gmail.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div
              className="p-8 rounded-2xl"
              style={{ background: '#111', border: '1px solid #2a2a2a' }}
            >
              <h2
                className="font-bold text-xl mb-6"
                style={{ color: '#e8e8e8', fontFamily: "'Playfair Display', serif" }}
              >
                Send Your Request
              </h2>

              {status === 'success' ? (
                <div
                  className="py-12 text-center rounded-xl"
                  style={{ background: 'rgba(212,175,55,0.05)', border: '1px solid rgba(212,175,55,0.3)' }}
                >
                  <div className="text-5xl mb-4">✅</div>
                  <h3
                    className="font-bold text-xl mb-2 gold-text"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Request Sent!
                  </h3>
                  <p className="text-sm" style={{ color: '#777' }}>
                    We'll review your request and get back to you within 24 hours via email or WhatsApp.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 btn-outline-gold px-6 py-2.5 rounded-lg text-sm"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form
                  name="custom-order"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  encType="multipart/form-data"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <input type="hidden" name="form-name" value="custom-order" />
                  <p style={{ display: 'none' }}>
                    <label>
                      Don't fill: <input name="bot-field" />
                    </label>
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#888' }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Your full name"
                        className="input-luxury w-full px-4 py-3 rounded-lg text-sm"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#888' }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="your@email.com"
                        className="input-luxury w-full px-4 py-3 rounded-lg text-sm"
                      />
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#888' }}>
                      WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      placeholder="+1 234 567 8900"
                      className="input-luxury w-full px-4 py-3 rounded-lg text-sm"
                    />
                  </div>

                  {/* Project Details */}
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#888' }}>
                      Project Details *
                    </label>
                    <textarea
                      name="project_details"
                      required
                      rows={4}
                      placeholder="Describe your design request in detail. Include style, theme, colors, text, and any specific requirements..."
                      className="input-luxury w-full px-4 py-3 rounded-lg text-sm resize-none"
                    />
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#888' }}>
                      Budget (USD)
                    </label>
                    <select
                      name="budget"
                      className="input-luxury w-full px-4 py-3 rounded-lg text-sm"
                      style={{ appearance: 'none' }}
                    >
                      <option value="">Select your budget range</option>
                      <option value="$10-$25">$10 – $25</option>
                      <option value="$25-$50">$25 – $50</option>
                      <option value="$50-$100">$50 – $100</option>
                      <option value="$100-$200">$100 – $200</option>
                      <option value="$200+">$200+</option>
                    </select>
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#888' }}>
                      Reference File (optional)
                    </label>
                    <div
                      className="border-2 border-dashed rounded-lg p-6 text-center"
                      style={{ borderColor: '#2a2a2a', background: '#0d0d0d' }}
                    >
                      <input
                        type="file"
                        name="reference_file"
                        accept="image/*,.pdf,.svg,.png,.jpg,.jpeg"
                        className="hidden"
                        id="file-upload"
                        onChange={(e) => {
                          const label = document.getElementById('file-label')
                          if (label && e.target.files?.[0]) {
                            label.textContent = e.target.files[0].name
                          }
                        }}
                      />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <div className="text-2xl mb-2">📎</div>
                        <p id="file-label" className="text-sm" style={{ color: '#555' }}>
                          Click to upload reference image or file
                        </p>
                        <p className="text-xs mt-1" style={{ color: '#444' }}>
                          PNG, JPG, PDF, SVG up to 8MB
                        </p>
                      </label>
                    </div>
                  </div>

                  {status === 'error' && (
                    <p className="text-sm py-3 px-4 rounded-lg" style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}>
                      Something went wrong. Please try again or contact us directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-4 rounded-xl text-sm font-bold btn-gold transition-opacity"
                    style={{ opacity: status === 'submitting' ? 0.7 : 1 }}
                  >
                    {status === 'submitting' ? 'Sending...' : '✦ Send Request ✦'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
