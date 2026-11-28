// Configuration globale de l'application (remplace l'ancien AppModule).
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { apiInterceptor } from './interceptors/api.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    // Active le routage en lui donnant la liste des pages (routes)
    provideRouter(routes, withComponentInputBinding()),
    // Active HttpClient et branche l'interceptor
    provideHttpClient(withInterceptors([apiInterceptor])),
  ],
};
