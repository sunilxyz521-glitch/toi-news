import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Ticker from '@/components/Ticker'

export default function Layout({ children, title, description }) {
  const site = process.env.NEXT_PUBLIC_SITE_NAME || 'NewsPulse'
  const tagline = process.env.NEXT_PUBLIC_SITE_TAGLINE || 'Trusted Headlines, Fast.'
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Head>
        <title>{title ? `${title} • ${site}` : `${site} • ${tagline}`}</title>
        <meta name="description" content={description || tagline} />
        <meta property="og:title" content={title ? `${title} • ${site}` : `${site}`} />
        <meta property="og:description" content={description || tagline} />
        <meta property="og:type" content="website" />
      </Head>
      <Header />
      <Ticker />
      <main className="flex-1 container mx-auto px-3 sm:px-4 lg:px-6 py-4">{children}</main>
      <Footer />
    </div>
  )
}
