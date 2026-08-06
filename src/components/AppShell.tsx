import { NavLink, Outlet } from 'react-router-dom'
import { HeartIcon, PokeballIcon } from './Icons'

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink className="brand" to="/" aria-label="DexScope Startseite">
          <span className="brand-mark"><PokeballIcon /></span>
          <span><strong>DEX</strong>SCOPE<small>FIELD RESEARCH SYSTEM</small></span>
        </NavLink>
        <nav aria-label="Hauptnavigation">
          <NavLink to="/" end>Pokédex</NavLink>
          <NavLink to="/favorites"><HeartIcon size={17}/> Favoriten</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer><span>DEXSCOPE // POKÉAPI TERMINAL</span><span>Daten von PokéAPI</span></footer>
    </div>
  )
}
