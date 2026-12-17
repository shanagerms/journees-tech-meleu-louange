import { useState } from 'react'
import './RegistrationForm.css'

export default function RegistrationForm({ activites }) {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const nom = formData.get('nom')
    const activite = formData.get('activite')

    setMessage(
      `Merci ${nom}. Votre demande pour « ${activite} » est prête, mais aucun service n’est connecté pour enregistrer l’inscription.`,
    )
  }

  return (
    <section
      className="registration"
      aria-labelledby="registration-title"
      id="inscription"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Réservez votre place</p>
          <h2 id="registration-title">Inscription</h2>
        </div>
      </div>
      <form className="registration-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="registration-name">Nom complet</label>
          <input
            autoComplete="name"
            id="registration-name"
            name="nom"
            placeholder="Votre nom complet"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="registration-email">Adresse e-mail</label>
          <input
            autoComplete="email"
            id="registration-email"
            name="email"
            placeholder="vous@exemple.com"
            required
            type="email"
          />
        </div>
        <div className="form-field">
          <label htmlFor="registration-activity">Activité</label>
          <select
            defaultValue=""
            id="registration-activity"
            name="activite"
            required
          >
            <option disabled value="">
              Choisissez une activité
            </option>
            {activites.map(({ titre }) => (
              <option key={titre} value={titre}>
                {titre}
              </option>
            ))}
          </select>
        </div>
        <button className="form-submit" type="submit">
          S’inscrire
        </button>
        {message && (
          <p className="form-message" role="status">
            {message}
          </p>
        )}
      </form>
    </section>
  )
}
