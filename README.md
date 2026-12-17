# Journées Tech

Application React avec Vite pour présenter le programme des Journées Tech, ses
chiffres clés et les places disponibles par activité.

## Démarrer

```sh
npm install
npm run dev
```

## Vérifier

```sh
npm run lint
npm run build
```

## Organisation

- `src/data/activities.js` contient les six activités du programme.
- `src/utils/statistiques.js` calcule les chiffres clés et trouve l’activité à
  la une sans modifier le tableau source.
- `src/components/ProgrammeTable.jsx` présente les horaires des deux jours.
- `src/components/RegistrationForm.jsx` présente le formulaire d’inscription.
- `src/components/InfosPratiques.jsx` affiche les informations pratiques et le
  champ de question.
- `src/components/ActivityCard.jsx` affiche une activité et son taux de
  remplissage.

## Analyse de l’extrait `InfosPratiques`

### Erreurs repérées dans l’extrait

- `function infos pratique( {` n’est pas une déclaration valide : un nom de
  fonction ne peut pas contenir d’espace et la signature est mal formée.
- Les balises JSX retournées sont plusieurs éléments frères sans parent commun.
- En JSX, les attributs HTML `class` et `for` s’écrivent `className` et
  `htmlFor`. L’espace dans `"question "` empêcherait aussi le label de
  correspondre à l’élément ayant `id="question"`.
- Les éléments `<img>` et `<input>` doivent être fermés en JSX, par exemple
  `<input ... />`. Une image de contenu doit aussi avoir un attribut `alt`.
- Le champ de question n’est pas placé dans un formulaire et n’a pas de bouton
  d’envoi dans l’extrait.

### Corrections présentes dans `InfosPratiques.jsx`

- Le composant est déclaré avec le nom valide `InfosPratiques` et retourne un
  élément racine `<footer>`.
- Le pied de page est structuré avec `className`; le label utilise
  `htmlFor="question"`, associé au champ `id="question"`.
- Le champ est dans un formulaire avec un bouton d’envoi. La soumission est
  gérée par `handleSubmit` et affiche un message de statut.
- L’élément `<input>` est correctement fermé. Aucun `<img>` n’est utilisé dans
  le pied de page actuel.
- Les styles du composant sont importés depuis
  `src/components/InfosPratiques.css`.

Le formulaire affiche un message local, mais aucun service n’est connecté pour
transmettre réellement la question.
