import { lazy, Suspense } from 'react'

const Styleguide = lazy(() => import('./pages/Styleguide'))

function App() {
  const path = window.location.pathname.replace(/\/+$/, '')

  if (path === '/styleguide') {
    return (
      <Suspense fallback={null}>
        <Styleguide />
      </Suspense>
    )
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2 bg-gray-900 px-5 text-center">
      <h1 className="text-title text-white">Moto IQ</h1>
      <p className="text-body text-gray-300">
        Phase 1 · see <a className="text-lime-500 underline" href="/styleguide">/styleguide</a>
      </p>
    </main>
  )
}

export default App
