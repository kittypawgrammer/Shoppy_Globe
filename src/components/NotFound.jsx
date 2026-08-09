import { Link, useLocation } from 'react-router-dom'

// 404 page shown for unknown routes. Displays the offending URL and
// possible causes, with navigation back home or to the previous page.
export default function NotFound() {
  const location = useLocation()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-md">
        <div className="mb-6">
          <svg
            className="w-24 h-24 mx-auto text-gray-300 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-4">Page Not Found</p>
        <p className="text-gray-500 mb-6">
          Sorry, we couldn't find the page you're looking for. The URL{' '}
          <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-purple-600">
            {location.pathname}
          </code>
          {' '}doesn't exist or has been moved.
        </p>
        <div className="space-y-3 mb-8 p-4 bg-white rounded-lg border border-gray-200 text-left">
          <h3 className="font-semibold text-gray-900 mb-2">Possible reasons:</h3>
          <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
            <li>The URL was typed incorrectly</li>
            <li>The page has been moved or deleted</li>
            <li>You followed a broken link</li>
          </ul>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="btn-primary w-full sm:w-auto"
          >
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-secondary w-full sm:w-auto"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}