import { useState } from 'react'
import './InfosPratiques.css'

export default function InfosPratiques() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage(
      'Votre question est prête, mais aucun service de contact n’est encore connecté.',
    )
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="eyebrow">Nous trouver</p>
          <h2>Infos pratiques</h2>
          <p className="footer-location">istile campus, amphi a</p>
        </div>
        <form className="question-form" onSubmit={handleSubmit}>
          <label htmlFor="question">Une question ?</label>
          <div className="question-control">
            <input
              id="question"
              name="question"
              placeholder="Une question ?"
              required
              type="text"
            />
            <button type="submit">Envoyer</button>
          </div>
          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </footer>
  )
}
