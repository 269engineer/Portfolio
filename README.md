# Portfolio React (Vite)

Portfolio responsive en français, conçu à partir des éléments de parcours déjà connus. **Les données LinkedIn n’ont pas encore été vérifiées.**

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir l’adresse affichée par Vite (généralement http://localhost:5173).

## Personnalisation

- Dans `src/App.jsx`, renseigner `profile.name`, `profile.linkedin`, `profile.github`, `profile.email`, la localisation et la présentation.
- Actualiser les projets et compétences pour qu’ils correspondent à votre profil LinkedIn public.
- Dans `src/styles.css`, modifier la palette et les styles.

## Déploiement

```bash
npm run build
```

Servir le dossier `dist/` depuis Nginx. Pour les URL de navigation React, configurer un fallback vers `index.html` si nécessaire.

Aucune donnée inventée sur les diplômes, dates ou expériences professionnelles.
