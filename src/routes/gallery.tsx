import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/gallery')({
  component: GalleryPage,
})

type Category = 'All' | 'Floral' | 'Wedding' | 'Christmas' | 'Islamic' | 'Typography' | 'Animal'

interface GalleryItem {
  id: number
  title: string
  category: Exclude<Category, 'All'>
  bg: string
  accent: string
  icon: string
}

const galleryItems: GalleryItem[] = [
  // Floral (9)
  { id: 1, title: 'Rose Bouquet SVG', category: 'Floral', bg: '#2d0a18', accent: '#f472b6', icon: '🌹' },
  { id: 2, title: 'Wildflower Bundle', category: 'Floral', bg: '#1a0a2d', accent: '#c084fc', icon: '🌸' },
  { id: 3, title: 'Sunflower Design', category: 'Floral', bg: '#2d1a00', accent: '#fbbf24', icon: '🌻' },
  { id: 4, title: 'Lavender Wreath', category: 'Floral', bg: '#1a0a2a', accent: '#a78bfa', icon: '💐' },
  { id: 5, title: 'Daisy Collection', category: 'Floral', bg: '#0a2a1a', accent: '#34d399', icon: '🌼' },
  { id: 6, title: 'Botanical Leaf', category: 'Floral', bg: '#0a1a0a', accent: '#4ade80', icon: '🌿' },
  { id: 7, title: 'Cherry Blossom', category: 'Floral', bg: '#2a0a14', accent: '#fb7185', icon: '🌺' },
  { id: 8, title: 'Peony Design', category: 'Floral', bg: '#20081a', accent: '#e879f9', icon: '🌷' },
  { id: 9, title: 'Tropical Floral', category: 'Floral', bg: '#0a1e10', accent: '#22c55e', icon: '🌴' },

  // Wedding (8)
  { id: 10, title: 'Bride & Groom', category: 'Wedding', bg: '#1a1a2e', accent: '#c4b5fd', icon: '💍' },
  { id: 11, title: 'Wedding Rings', category: 'Wedding', bg: '#1e1800', accent: '#d4af37', icon: '💒' },
  { id: 12, title: 'Elegant Monogram', category: 'Wedding', bg: '#1a0e2a', accent: '#a78bfa', icon: '✨' },
  { id: 13, title: 'Wedding Arch', category: 'Wedding', bg: '#2e1818', accent: '#fca5a5', icon: '🕊️' },
  { id: 14, title: 'Save The Date', category: 'Wedding', bg: '#18182e', accent: '#93c5fd', icon: '📅' },
  { id: 15, title: 'Wedding Invite', category: 'Wedding', bg: '#1e1818', accent: '#fcd34d', icon: '💌' },
  { id: 16, title: 'Mr & Mrs Design', category: 'Wedding', bg: '#1a1e18', accent: '#86efac', icon: '🥂' },
  { id: 17, title: 'Anniversary SVG', category: 'Wedding', bg: '#2a1818', accent: '#f9a8d4', icon: '❤️' },

  // Christmas (8)
  { id: 18, title: 'Christmas Tree', category: 'Christmas', bg: '#0a1e0a', accent: '#22c55e', icon: '🎄' },
  { id: 19, title: 'Santa Claus SVG', category: 'Christmas', bg: '#1e0a0a', accent: '#ef4444', icon: '🎅' },
  { id: 20, title: 'Snowflake Bundle', category: 'Christmas', bg: '#0a0a1e', accent: '#93c5fd', icon: '❄️' },
  { id: 21, title: 'Christmas Wreath', category: 'Christmas', bg: '#0a180a', accent: '#4ade80', icon: '🎁' },
  { id: 22, title: 'Reindeer Design', category: 'Christmas', bg: '#2a1400', accent: '#fdba74', icon: '🦌' },
  { id: 23, title: 'Christmas Star', category: 'Christmas', bg: '#1e1800', accent: '#fbbf24', icon: '⭐' },
  { id: 24, title: 'Merry Christmas', category: 'Christmas', bg: '#1e0808', accent: '#fca5a5', icon: '🎶' },
  { id: 25, title: 'Holly & Berries', category: 'Christmas', bg: '#0a1a0a', accent: '#dc2626', icon: '🌟' },

  // Islamic (9)
  { id: 26, title: 'Allah Calligraphy', category: 'Islamic', bg: '#001a1a', accent: '#2dd4bf', icon: '☪️' },
  { id: 27, title: 'Bismillah Script', category: 'Islamic', bg: '#0a0a1e', accent: '#818cf8', icon: '✍️' },
  { id: 28, title: 'Ramadan Kareem', category: 'Islamic', bg: '#0a1814', accent: '#34d399', icon: '🌙' },
  { id: 29, title: 'Eid Mubarak', category: 'Islamic', bg: '#180a1a', accent: '#d8b4fe', icon: '🕌' },
  { id: 30, title: 'Mosque Silhouette', category: 'Islamic', bg: '#001020', accent: '#38bdf8', icon: '🏛️' },
  { id: 31, title: 'Islamic Geometry', category: 'Islamic', bg: '#100a00', accent: '#d4af37', icon: '🔷' },
  { id: 32, title: 'Quran Verse', category: 'Islamic', bg: '#0a180a', accent: '#86efac', icon: '📖' },
  { id: 33, title: 'Arabic Pattern', category: 'Islamic', bg: '#1a0a00', accent: '#fb923c', icon: '🌿' },
  { id: 34, title: 'Crescent Moon', category: 'Islamic', bg: '#00081a', accent: '#60a5fa', icon: '🌛' },

  // Typography (8)
  { id: 35, title: 'Script Alphabet', category: 'Typography', bg: '#1a001a', accent: '#e879f9', icon: '🔤' },
  { id: 36, title: 'Bold Serif Set', category: 'Typography', bg: '#1a1a00', accent: '#facc15', icon: '🅰️' },
  { id: 37, title: 'Cursive Monogram', category: 'Typography', bg: '#001a1a', accent: '#22d3ee', icon: '✒️' },
  { id: 38, title: 'Retro Lettering', category: 'Typography', bg: '#1a0800', accent: '#fb923c', icon: '📝' },
  { id: 39, title: 'Boho Quotes', category: 'Typography', bg: '#0a001a', accent: '#a78bfa', icon: '💬' },
  { id: 40, title: 'Modern Sans', category: 'Typography', bg: '#0a0a0a', accent: '#d1d5db', icon: '🔡' },
  { id: 41, title: 'Vintage Badge', category: 'Typography', bg: '#140a00', accent: '#d97706', icon: '🏷️' },
  { id: 42, title: 'Name Frame', category: 'Typography', bg: '#001a0a', accent: '#4ade80', icon: '🖼️' },

  // Animal (8)
  { id: 43, title: 'Lion Mandala', category: 'Animal', bg: '#1e0e00', accent: '#f59e0b', icon: '🦁' },
  { id: 44, title: 'Fox Outline', category: 'Animal', bg: '#1e0800', accent: '#fb923c', icon: '🦊' },
  { id: 45, title: 'Butterfly SVG', category: 'Animal', bg: '#0e001e', accent: '#c084fc', icon: '🦋' },
  { id: 46, title: 'Bear Design', category: 'Animal', bg: '#140a00', accent: '#d97706', icon: '🐻' },
  { id: 47, title: 'Owl Illustration', category: 'Animal', bg: '#001018', accent: '#38bdf8', icon: '🦉' },
  { id: 48, title: 'Deer Silhouette', category: 'Animal', bg: '#0a1008', accent: '#84cc16', icon: '🦌' },
  { id: 49, title: 'Wolf Howling', category: 'Animal', bg: '#080810', accent: '#818cf8', icon: '🐺' },
  { id: 50, title: 'Hummingbird', category: 'Animal', bg: '#001818', accent: '#2dd4bf', icon: '🐦' },
]

const categories: Category[] = ['All', 'Floral', 'Wedding', 'Christmas', 'Islamic', 'Typography', 'Animal']

function GalleryPage() {
  const [active, setActive] = useState<Category>('All')

  const filtered = active === 'All' ? galleryItems : galleryItems.filter((i) => i.category === active)

  return (
    <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
      {/* Header */}
      <section
        className="py-20 px-4 text-center"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%), #0a0a0a',
        }}
      >
        <div className="badge-gold inline-block mb-4">Preview Gallery</div>
        <h1
          className="gold-text mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '800',
          }}
        >
          Design Preview Gallery
        </h1>
        <p className="max-w-xl mx-auto" style={{ color: '#777' }}>
          Browse our curated collection of premium design categories. All previews are watermarked — full files available in bundles.
        </p>
      </section>

      <div className="gold-divider" />

      {/* Category filters */}
      <section className="py-8 px-4 sticky" style={{ top: '64px', background: '#0a0a0a', zIndex: 40, borderBottom: '1px solid #1a1a1a' }}>
        <div className="max-w-6xl mx-auto flex gap-2 flex-wrap justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200"
              style={{
                background: active === cat ? 'linear-gradient(135deg, #b8860b, #d4af37)' : '#1a1a1a',
                color: active === cat ? '#0a0a0a' : '#888',
                border: active === cat ? '1px solid #d4af37' : '1px solid #2a2a2a',
              }}
            >
              {cat}
              {cat !== 'All' && (
                <span className="ml-1.5 opacity-60">
                  ({galleryItems.filter((i) => i.category === cat).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-10 px-4 pb-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-sm mb-8" style={{ color: '#444' }}>
            Showing <span style={{ color: '#d4af37' }}>{filtered.length}</span> designs
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="gallery-item rounded-xl overflow-hidden relative"
                style={{ aspectRatio: '1', cursor: 'pointer' }}
              >
                {/* Background */}
                <div
                  className="gallery-placeholder w-full h-full flex flex-col items-center justify-center gap-2"
                  style={{ background: item.bg }}
                >
                  <span className="text-3xl">{item.icon}</span>
                  <span
                    className="text-xs font-semibold text-center px-2"
                    style={{ color: item.accent, fontSize: '0.65rem', lineHeight: '1.3' }}
                  >
                    {item.title}
                  </span>
                </div>

                {/* Watermark */}
                <div className="gallery-watermark">
                  <span
                    style={{
                      fontSize: '0.55rem',
                      color: 'rgba(212,175,55,0.3)',
                      fontWeight: '700',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      transform: 'rotate(-30deg)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    DesignBundlesPro Preview
                  </span>
                </div>

                {/* Category chip */}
                <div
                  className="absolute top-2 left-2"
                  style={{
                    background: 'rgba(0,0,0,0.7)',
                    border: '1px solid rgba(212,175,55,0.2)',
                    borderRadius: '4px',
                    padding: '2px 5px',
                    fontSize: '0.55rem',
                    color: '#d4af37',
                    fontWeight: '600',
                    letterSpacing: '0.05em',
                  }}
                >
                  {item.category}
                </div>

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'rgba(0,0,0,0.75)' }}
                >
                  <div className="text-center p-2">
                    <p className="text-xs font-semibold mb-2" style={{ color: '#d4af37' }}>
                      {item.title}
                    </p>
                    <a
                      href="/bundles"
                      className="text-xs px-3 py-1 rounded-full no-underline"
                      style={{ background: 'linear-gradient(135deg, #b8860b, #d4af37)', color: '#0a0a0a', fontWeight: '700' }}
                    >
                      Get Bundle
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 px-4 text-center"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a' }}
      >
        <h2
          className="gold-text mb-4"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: '700' }}
        >
          Love What You See?
        </h2>
        <p className="mb-8 text-sm" style={{ color: '#666' }}>
          All designs available in full quality without watermarks in our bundles.
        </p>
        <a
          href="/bundles"
          className="btn-gold px-10 py-3.5 rounded-lg text-sm font-bold no-underline inline-block"
        >
          Get Your Bundle Now
        </a>
      </section>
    </main>
  )
}
