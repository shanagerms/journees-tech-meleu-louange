import './ActivityCard.css'

export default function ActivityCard({ activite }) {
  const { titre, type, jour, creneau, salle, places, inscrits } = activite
  const placesRestantes = places - inscrits
  const complet = placesRestantes === 0

  return (
    <article className="activity-card">
      <div className="card-topline">
        <span className="activity-type">{type}</span>
        <span className="day-label">Jour {jour}</span>
      </div>
      <h3>{titre}</h3>
      <p className="activity-time">
        {creneau} <span aria-hidden="true">·</span> {salle}
      </p>
      <div
        className="capacity-track"
        role="progressbar"
        aria-label={`Places inscrites pour ${titre}`}
        aria-valuemin={0}
        aria-valuemax={places}
        aria-valuenow={inscrits}
      >
        <span style={{ width: `${(inscrits / places) * 100}%` }} />
      </div>
      <p className="capacity-label">
        {complet ? 'Complet' : `${placesRestantes} places restantes`}
        <span>
          {inscrits}/{places} inscrits
        </span>
      </p>
    </article>
  )
}
