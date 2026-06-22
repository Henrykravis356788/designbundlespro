import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'DesignBundlesPro — Premium SVG, PNG, EPS & PDF Design Files' },
      {
        name: 'description',
        content:
          'Premium SVG, PNG, EPS & PDF Design Files for Etsy Sellers, POD businesses, and crafters. Instant download with commercial license included.',
      },
      { name: 'keywords', content: 'SVG bundles, PNG designs, Etsy seller files, commercial license, POD designs, digital downloads' },
      { property: 'og:title', content: 'DesignBundlesPro — Premium Design Files' },
      { property: 'og:description', content: 'Premium SVG, PNG, EPS & PDF Design Files for Etsy Sellers' },
      { property: 'og:type', content: 'website' },
    ],
    links: [
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body style={{ background: '#0a0a0a' }}>
        <Nav />
        {children}
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
