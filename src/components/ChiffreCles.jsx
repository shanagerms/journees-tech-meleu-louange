import { formaterResumeStatistiques } from '../utils/statistiques.js'
import './ChiffreCles.css'

export default function Summary({ statistiques }) {
  return (
    <section className="summary" aria-label="Chiffres clés">
      <p>{formaterResumeStatistiques(statistiques)}</p>
      <dl className="stat-grid">
        <div className="stat-card">
          <dt>Activités</dt>
          <dd>{statistiques.nombreActivites}</dd>
        </div>
        <div className="stat-card">
          <dt>Inscriptions</dt>
          <dd>{statistiques.totalInscrits}</dd>
        </div>
        <div className="stat-card">
          <dt>Places disponibles</dt>
          <dd>{statistiques.placesRestantes}</dd>
        </div>
        <div className="stat-card">
          <dt>Remplissage</dt>
          <dd>{statistiques.tauxRemplissage}%</dd>
        </div>
      </dl>
    </section>
  )
}
