import { createRootRoute, Outlet } from '@tanstack/react-router'

function RootLayout() {
  return (
    <div>
      <header>
        <h1>Catálogo de Filmes</h1>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>Catálogo de Filmes - 2026</p>
      </footer>
    </div>
  )
}

export const Route = createRootRoute({
  component: RootLayout,
})