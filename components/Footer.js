import Link from 'next/link'
export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-8 text-sm text-gray-600">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <p>© {new Date().getFullYear()} {process.env.NEXT_PUBLIC_SITE_NAME || 'NewsPulse'}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/about" className="hover:text-gray-900">About</Link>
            <Link href="/contact" className="hover:text-gray-900">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
