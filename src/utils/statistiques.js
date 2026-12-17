export function calculerStatistiques(activites) {
  const totaux = activites.reduce(
    (resultat, { places, inscrits }) => ({
      totalPlaces: resultat.totalPlaces + places,
      totalInscrits: resultat.totalInscrits + inscrits,
    }),
    { totalPlaces: 0, totalInscrits: 0 },
  )
  const activitesCompletes = activites.filter(
    ({ places, inscrits }) => inscrits >= places,
  ).length
  const placesRestantes = totaux.totalPlaces - totaux.totalInscrits
  const tauxRemplissage = totaux.totalPlaces
    ? Math.round((totaux.totalInscrits / totaux.totalPlaces) * 100)
    : 0

  return {
    nombreActivites: activites.length,
    ...totaux,
    placesRestantes,
    activitesCompletes,
    tauxRemplissage,
  }
}

export function trouverActiviteALaUne(activites) {
  return activites.reduce(
    (activiteEnTete, activite) =>
      !activiteEnTete || activite.inscrits > activiteEnTete.inscrits
        ? activite
        : activiteEnTete,
    null,
  )
}

export function formaterResumeStatistiques({
  nombreActivites,
  totalInscrits,
  totalPlaces,
}) {
  return `${nombreActivites} activités · ${totalInscrits} inscrits sur ${totalPlaces} places`
}
