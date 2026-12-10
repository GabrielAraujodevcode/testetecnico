import { createFileRoute } from '@tanstack/react-router'

function Home() {
  return (
    <h2>
      Roteamento por arquivos funcionando!
    </h2>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})