import './ProgrammeTable.css'

export default function ProgrammeTable({ activites }) {
  const activitesJour1 = activites.filter(({ jour }) => jour === 1)
  const activitesJour2 = activites.filter(({ jour }) => jour === 2)
  const lignes = activitesJour1.map((activiteJour1, index) => {
    const activiteJour2 = activitesJour2[index]
    const creneau =
      activiteJour1.creneau === activiteJour2.creneau
        ? activiteJour1.creneau
        : `J1 ${activiteJour1.creneau} · J2 ${activiteJour2.creneau}`

    return { creneau, activiteJour1, activiteJour2 }
  })

  return (
    <section
      className="programme"
      aria-labelledby="programme-title"
      id="programme"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Les deux journées</p>
          <h2 id="programme-title">Programme</h2>
        </div>
      </div>
      <div className="programme-table-wrap">
        <table className="programme-table">
          <thead>
            <tr>
              <th scope="col">Créneau</th>
              <th scope="col">Jour 1 : 18 mars</th>
              <th scope="col">Jour 2 : 19 mars</th>
            </tr>
          </thead>
          <tbody>
            {lignes.map(({ creneau, activiteJour1, activiteJour2 }) => (
              <tr key={creneau}>
                <th scope="row">{creneau}</th>
                {[activiteJour1, activiteJour2].map((activite) => (
                  <td key={activite.titre}>
                    <span className="programme-title">{activite.titre}</span>
                    <span className="programme-room">({activite.salle})</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
