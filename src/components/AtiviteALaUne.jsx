import './ActiviteALaUne.css'

export default function FeaturedActivity({ activite }) {
  return (
    <section
      aria-labelledby="featured-title"
      className="featured"
      id="activite-a-la-une"
    >
      <div>
        <p className="eyebrow">Activité à la une</p>
        <h2 id="featured-title">{activite.titre}</h2>
        <p className="featured-details">
          {activite.type} <span aria-hidden="true">·</span> Jour {activite.jour}{' '}
          <span aria-hidden="true">·</span> {activite.creneau}{' '}
          <span aria-hidden="true">·</span> {activite.salle}
        </p>
        <p className="featured-capacity">
          {activite.inscrits} inscrits sur {activite.places} places
        </p>
      </div>
    </section>
  )
}
