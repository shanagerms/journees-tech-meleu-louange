import ActivityCard from './ActivityCard.jsx'
import './ActivitiesSection.css'

export default function ActivitiesSection({ activites, statistiques }) {
  return (
    <section
      aria-labelledby="activities-title"
      className="activities"
      id="activites"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">À découvrir</p>
          <h2 id="activities-title">Les activités</h2>
        </div>
        <p>
          {statistiques.activitesCompletes} activité
          {statistiques.activitesCompletes === 1 ? '' : 's'} complète
          {statistiques.activitesCompletes === 1 ? '' : 's'}
        </p>
      </div>
      <div className="activity-grid">
        {activites.map((activite) => (
          <ActivityCard key={activite.titre} activite={activite} />
        ))}
      </div>
    </section>
  )
}
