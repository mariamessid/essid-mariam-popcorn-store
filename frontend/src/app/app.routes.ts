// Table de routage : associe une URL à un composant.
import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin.guard';
import { HomeComponent } from './components/home.component';
import { RecettesListComponent } from './components/recettes-list.component';
import { RecetteDetailComponent } from './components/recette-detail.component';
import { ComposerComponent } from './components/composer.component';
import { PanierComponent } from './components/panier.component';
import { LoginComponent } from './components/login.component';
import { AdminComponent } from './components/admin.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Maison Popcorn' },
  { path: 'recettes', component: RecettesListComponent, title: 'Nos saveurs' },
  { path: 'recettes/:id', component: RecetteDetailComponent, title: 'Détail de la saveur' }, // paramètre de route
  { path: 'composer', component: ComposerComponent, title: 'Composer ma Tinbox' },
  { path: 'panier', component: PanierComponent, title: 'Mon panier' },
  { path: 'login', component: LoginComponent, title: 'Connexion' },
  { path: 'admin', component: AdminComponent, canActivate: [adminGuard], title: 'Administration' }, // route protégée
  { path: '**', redirectTo: '' }, // toute URL inconnue -> accueil
];
