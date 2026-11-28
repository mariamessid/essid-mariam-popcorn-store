# Questions probables en soutenance

- **Pourquoi des Signals plutôt que des variables ?** Ils notifient Angular précisément de ce qui change ; `computed` recalcule les valeurs dérivées (total du panier) sans code manuel.
- **Différence `@Input` / `@Output` ?** `@Input` : le parent envoie une donnée à l'enfant. `@Output` + `EventEmitter` : l'enfant prévient le parent.
- **À quoi sert l'interceptor ?** Ajouter le JWT à chaque requête et traiter les erreurs API au même endroit.
- **À quoi sert le Guard ?** Bloquer l'accès à `/admin` sans connexion (redirection vers `/login`). Le vrai contrôle reste côté API (middleware JWT).
- **Pourquoi un Dockerfile multi-étapes ?** Node sert uniquement à compiler ; l'image finale (Nginx) est légère.
- **Pourquoi `try_files` ?** Angular est une SPA : un rechargement sur `/recettes/3` doit renvoyer `index.html`.
- **Pourquoi un ORM ?** Sequelize évite le SQL manuel et gère les relations (`belongsToMany`).
- **Où est la validation ?** Côté Angular (UX, validateur personnalisé) ET côté API (sécurité : on ne fait jamais confiance au client).
