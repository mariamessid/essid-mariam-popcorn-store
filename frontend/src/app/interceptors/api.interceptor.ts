// HTTP INTERCEPTOR (version fonctionnelle) : s'exécute sur CHAQUE requête/réponse HTTP.
// Il fait deux choses de façon centralisée :
//   1) ajoute le jeton JWT dans l'en-tête Authorization (si connecté)
//   2) intercepte les erreurs de l'API pour afficher un message clair
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const notif = inject(NotificationService);
  const router = inject(Router);
  //ajout du jeton (à l'aller)
  //   // Les requêtes HTTP sont immuables : on les "clone" pour ajouter l'en-tête
  const token = auth.token();
  const requete = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;
  //au retour : gestion des erreurs 
  return next(requete).pipe(
    catchError((erreur: HttpErrorResponse) => {
      if (erreur.status === 401 && !req.url.includes('/auth/login')) {
        auth.logout(); // jeton expiré/invalide : on déconnecte et on renvoie vers /login
        router.navigate(['/login']);
        notif.afficher('Session expirée, veuillez vous reconnecter.');
      } else if (erreur.status === 0) {
        notif.afficher('Serveur injoignable. Vérifiez que le backend est démarré.');
      } else {
        notif.afficher(erreur.error?.message ?? `Erreur ${erreur.status}`);
      }
      return throwError(() => erreur); // on relance l'erreur pour que le composant puisse aussi réagir
    })
  );
};
