// Connexion administrateur : formulaire réactif + appel à AuthService.
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  template: `
    <div class="carte boite">
      <h1>Connexion</h1>
      <p class="muted">Espace réservé à l'administration.</p>
      <form [formGroup]="form" (ngSubmit)="envoyer()">
        <div class="champ"><label for="email">E-mail</label>
          <input id="email" type="email" formControlName="email" autocomplete="username"></div>
        <div class="champ"><label for="mdp">Mot de passe</label>
          <input id="mdp" type="password" formControlName="password" autocomplete="current-password"></div>
        <button class="btn" type="submit" [disabled]="form.invalid">Se connecter</button>
      </form>
    </div>
  `,
  styles: [`.boite { max-width: 420px; margin: 2rem auto; }`],
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  envoyer(): void {
    const { email, password } = this.form.getRawValue();
    // L'erreur éventuelle (401) est affichée par l'interceptor
    this.auth.login(email, password).subscribe(() => this.router.navigate(['/admin']));
  }
}
