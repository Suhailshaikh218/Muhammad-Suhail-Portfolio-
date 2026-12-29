import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950 text-white px-4">
      <div className="text-center max-w-md">
        <h1 className="text-8xl font-bold mb-4 gradient-text">404</h1>
        <h2 className="text-3xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-dark-400 mb-8">
          Sorry, the page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full font-medium hover:shadow-lg transition-all"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  )
}
