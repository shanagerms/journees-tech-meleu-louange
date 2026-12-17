import './App.css'
import ActivitiesSection from './components/ActivitiesSection.jsx'
import FeaturedActivity from './components/AtiviteALaUne.jsx'
import Header from './components/Header.jsx'
import InfosPratiques from './components/InfosPratiques.jsx'
import ProgrammeTable from './components/ProgrammeTable.jsx'
import RegistrationForm from './components/RegistrationForm.jsx'
import Summary from './components/ChiffreCles.jsx'
import { activites } from './data/activities.js'
import {
  calculerStatistiques,
  trouverActiviteALaUne,
} from './utils/statistiques.js'

const statistiques = calculerStatistiques(activites)
const activiteALaUne = trouverActiviteALaUne(activites)

export default function App() {
  return (
    <>
      <main className="page-shell">
        <Header />
        <Summary statistiques={statistiques} />
        <ProgrammeTable activites={activites} />
        {activiteALaUne && <FeaturedActivity activite={activiteALaUne} />}
        <ActivitiesSection activites={activites} statistiques={statistiques} />
        <RegistrationForm activites={activites} />
      </main>
      <InfosPratiques />
    </>
  )
}
