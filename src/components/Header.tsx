
import { Link } from '@tanstack/react-router'

function Header() {
  return (
    <header className="absolute left-0 top-0 z-50 w-full border-b border-white/10 bg-zinc-950/70 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">

        <Link to="/" className="text-2xl font-black tracking-tight text-red-600">
          CINE<span className="text-white">FLIX</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-300 md:flex">
          <Link to="/" className="transition-colors hover:text-white">
            Início
          </Link>

          <a href="#populares" className="transition-colors hover:text-white">
            Populares
          </a>
        </nav>

        <div className="text-sm font-medium text-zinc-400">
          CATÁLOGO DE FILMES
        </div>

      </div>
    </header>
  )
}

export default Header
