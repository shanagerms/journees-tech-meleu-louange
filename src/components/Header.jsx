import './Header.css'

export default function Header() {
  return (
    <header className="page-header" id="accueil">
      <p className="eyebrow">Programme de l’événement</p>
      <h1>Journées Tech</h1>
      <p className="intro">
        Deux journées pour apprendre, partager et imaginer le numérique de
        demain.
      </p>
      <nav aria-label="Navigation principale" className="main-navigation">
        <a href="#accueil">Accueil</a>
        <a href="#programme">Programme</a>
        <a href="#activite-a-la-une">Activité à la une</a>
        <a href="#inscription">Inscription</a>
      </nav>
    </header>
  )
}
