import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from '@tanstack/react-router'

function Header() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [hash, setHash] = useState(() =>
    typeof window === 'undefined' ? '' : window.location.hash,
  )

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash)

    window.addEventListener('hashchange', syncHash)
    window.addEventListener('popstate', syncHash)
    return () => {
      window.removeEventListener('hashchange', syncHash)
      window.removeEventListener('popstate', syncHash)
    }
  }, [])

  const activeSection = pathname !== '/'
    ? null
    : hash === '#carregar-mais'
      ? 'loadMore'
      : hash === '#populares'
      ? 'popular'
      : hash === '#pesquisa'
        ? 'search'
        : 'home'
  const mobileActiveIndex = activeSection === 'home'
    ? 0
    : activeSection === 'search'
      ? 1
      : activeSection === 'popular'
      ? 2
      : activeSection === 'loadMore'
        ? 3
        : -1
  const mobileIndicatorStyle = {
    transform: `translateX(${Math.max(mobileActiveIndex, 0) * 100}%)`,
  }
  const desktopLinkClass = (section: 'home' | 'popular') =>
    `rounded-full px-2.5 py-2 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500 motion-reduce:transition-none lg:px-3 lg:text-base xl:text-lg ${
      activeSection === section ? 'text-white' : 'text-zinc-400 hover:text-white'
    }`
  const mobileLinkClass = (section: 'home' | 'search' | 'popular' | 'loadMore') =>
    `relative z-10 flex h-14 flex-1 items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 motion-reduce:transition-none ${
      activeSection === section ? 'text-white' : 'text-zinc-400 hover:text-white'
    }`

  const goToSection = (sectionId: string) => {
    setHash(`#${sectionId}`)
    navigate({ to: '/', hash: `#${sectionId}` }).then(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
    })
  }

  return (
    <>
      <Link
        to="/"
        aria-label="Cineflix - Início"
        className="absolute left-5 top-5 z-50 flex items-center gap-2.5 rounded-full md:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white shadow-lg shadow-red-950/30">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4" />
          </svg>
        </span>
        <span className="text-sm font-bold tracking-wide text-white drop-shadow-md">CINEFLIX</span>
      </Link>

      <header className="absolute left-0 top-0 z-50 hidden w-full px-6 pt-6 md:block">
        <nav
          aria-label="Navegação principal"
          className="relative mx-auto flex h-[62px] max-w-5xl items-center rounded-full border border-zinc-700 bg-[#151515] px-3"
        >
            <Link
              to="/"
              aria-label="Cineflix - Início"
              className="flex shrink-0 items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4" />
                </svg>
              </span>
              <span className="text-sm font-bold tracking-wide text-white">CINEFLIX</span>
            </Link>

            <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1 sm:gap-3">
              <Link to="/" aria-current={activeSection === 'home' ? 'page' : undefined} className={desktopLinkClass('home')}>
                Inicio
              </Link>
              <a href="/#populares" aria-current={activeSection === 'popular' ? 'location' : undefined} className={desktopLinkClass('popular')}>
                Populares
              </a>
              <a href="/#populares" className="rounded-full px-2.5 py-2 text-sm text-zinc-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500 motion-reduce:transition-none lg:px-3 lg:text-base xl:text-lg">
                Explorar
              </a>
            </div>

            <a
              href="/#pesquisa" onClick={(event) => { event.preventDefault(); goToSection('pesquisa') }}
              aria-label="Pesquisar filmes"
              className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600 text-white transition-colors hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 motion-reduce:transition-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </a>
        </nav>
      </header>

      <nav
        aria-label="Navegação mobile"
        className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-40px)] max-w-[664px] -translate-x-1/2 rounded-full border border-zinc-800 bg-[#151515] px-5 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.5)] md:hidden"
      >
        <div className="relative flex items-center">
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 z-0 flex w-1/4 items-center justify-center transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none ${mobileActiveIndex < 0 ? 'opacity-0' : 'opacity-100'}`}
            style={mobileIndicatorStyle}
          >
            <span className="h-12 w-12 rounded-full bg-red-600 shadow-[0_0_18px_rgba(220,38,38,0.28)]" />
          </span>
          <Link to="/" aria-label="Início" aria-current={activeSection === 'home' ? 'page' : undefined} onClick={(event) => { event.preventDefault(); goToSection('inicio') }} className={mobileLinkClass('home')}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m3 10 9-7 9 7" />
              <path d="M5 9v12h14V9M9 21v-7h6v7" />
            </svg>
          </Link>
          <a href="/#pesquisa" onClick={(event) => { event.preventDefault(); goToSection('pesquisa') }} aria-label="Pesquisar" aria-current={activeSection === 'search' ? 'location' : undefined} className={mobileLinkClass('search')}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </a>
          <Link
            to="/"
            aria-label="Cineflix - Início"
            onClick={(event) => { event.preventDefault(); goToSection('populares') }} className="relative z-10 flex h-14 flex-1 items-center justify-center rounded-full text-zinc-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 motion-reduce:transition-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4" />
            </svg>
          </Link>
          <Link to="/" aria-label="Carregar mais filmes" aria-current={activeSection === 'loadMore' ? 'location' : undefined} onClick={(event) => { event.preventDefault(); goToSection('carregar-mais') }} className={mobileLinkClass('loadMore')}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4" />
            </svg>
          </Link>
        </div>
      </nav>
    </>
  )
}

export default Header
