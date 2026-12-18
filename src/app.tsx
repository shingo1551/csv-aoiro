import { LocationProvider, Route, Router, useLocation } from 'preact-iso'
import { AboutPage } from './pages/AboutPage.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { NotFoundPage } from './pages/NotFoundPage.tsx'
import './app.css'

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
] as const

function NavBar() {
  const { path } = useLocation()

  return (
    <header class="site-header">
      <a href="/" class="site-brand">
        csv-aoiro
      </a>
      <nav class="site-nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const isActive = path === item.href
          return (
            <a
              key={item.href}
              href={item.href}
              class={isActive ? 'nav-link active' : 'nav-link'}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.label}
            </a>
          )
        })}
      </nav>
    </header>
  )
}

export function App() {
  return (
    <LocationProvider>
      <NavBar />
      <main class="page-content">
        <Router>
          <Route path="/" component={HomePage} />
          <Route path="/about" component={AboutPage} />
          <Route default component={NotFoundPage} />
        </Router>
      </main>
    </LocationProvider>
  )
}
