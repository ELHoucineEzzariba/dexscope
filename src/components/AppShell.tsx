import { NavLink, Outlet } from 'react-router-dom'
import { HeartIcon, PokeballIcon } from './Icons'

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink className="brand" to="/" aria-label="DexScope Startseite">
          <span className="brand-mark"><PokeballIcon /></span>
          <span>DexScope</span>
        </NavLink>
        <nav aria-label="Hauptnavigation">
          <NavLink to="/" end>Pokédex</NavLink>
          <NavLink to="/favorites"><HeartIcon size={17}/> Favoriten</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer>
        <span>Fanprojekt mit Daten der <a href="https://pokeapi.co">PokéAPI</a>, ohne Verbindung zu Nintendo oder The Pokémon Company</span>
        <span><a href="https://ezzariba.com/impressum">Impressum</a><a href="https://ezzariba.com/datenschutz">Datenschutz</a></span>
      </footer>
    </div>
  )
}
