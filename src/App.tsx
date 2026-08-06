import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { FavoritesPage } from './pages/FavoritesPage'
import { PokedexPage } from './pages/PokedexPage'
import { PokemonDetailPage } from './pages/PokemonDetailPage'

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <PokedexPage /> },
      { path: '/pokemon/:id', element: <PokemonDetailPage /> },
      { path: '/favorites', element: <FavoritesPage /> },
      { path: '*', element: <div className="state-panel detail-error"><strong>404 // Unbekannter Sektor</strong><p>Diese Seite existiert nicht.</p><a href="/">Zurück zum Pokédex</a></div> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
