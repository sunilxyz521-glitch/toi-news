import Link from 'next/link'
import { useRouter } from 'next/router'

const nav = [
  { label: 'Home', href: '/' },
  { label: 'India', href: '/category/in' },
  { label: 'World', href: '/category/world' },
  { label: 'Business', href: '/category/business' },
  { label: 'Technology', href: '/category/technology' },
  { label: 'Sports', href: '/category/sports' },
  { label: 'Entertainment', href: '/category/entertainment' },
  { label: 'Health', href: '/category/health' },
]

export default function Header() {
  const r = useRouter()
  return (
    <header className="bg-white/90 backdrop-blur sticky top-0 z-50 border-b">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-extrabold text-2xl tracking-tight text-gray-900">
            {process.env.NEXT_PUBLIC_SITE_NAME || 'NewsPulse'}
          </Link>
          <div className="hidden md:flex gap-4">
            {nav.map(item => (
              <Link key={item.href} href={item.href} className={`text-sm font-medium px-2 py-1 rounded hover:bg-gray-100 ${r.asPath===item.href? 'text-brand-700' : 'text-gray-700'}`}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
