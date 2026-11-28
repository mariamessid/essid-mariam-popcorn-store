// PAGE D'ACCUEIL éditoriale : Hero plein écran, galerie « Nos recettes », présentation des Tinboxes.
// Les animations sont en CSS pur (voir styles.css : .apparition et .revele).
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FORMATS } from '../models/tinbox.model';
import { VolumeLitresPipe } from '../pipes/volume-litres.pipe';
import { PHOTOS } from '../data/photos';

@Component({
  selector: 'app-home',
  imports: [RouterLink, VolumeLitresPipe],
  template: `
    <!-- ============ 1. HERO ============ -->
    <section class="hero">
      <div class="hero-contenu">
        <div class="hero-texte">
          <!-- --d = délai d'animation : les éléments apparaissent l'un après l'autre -->
          <h1 class="apparition" style="--d: 0ms">7,57 litres<br>de bonheur</h1>
          <p class="sous-titre apparition" style="--d: 180ms">L'art du popcorn artisanal préparé chaque jour.</p>
          <a routerLink="/composer" class="btn btn-accent btn-grand apparition" style="--d: 360ms">Composer ma Tinbox</a>
        </div>
        <div class="hero-image apparition" style="--d: 250ms">
          <div class="arche">
            <img [src]="photos.hero" alt="Popcorn au caramel beurre salé" fetchpriority="high" />
          </div>
          <!-- Petite vignette ronde qui chevauche l'arche -->
          <div class="vignette flotte">
            <img [src]="photos.heroSecondaire" alt="Popcorn au chocolat au lait" />
          </div>
          <span class="macaron">Préparé<br>chaque jour</span>
        </div>
      </div>
    </section>

    <!-- ============ 2. NOS RECETTES (galerie minimaliste) ============ -->
    <section class="recettes section">
      <div class="recettes-texte revele">
        <h2>Nos recettes</h2>
        <p class="editorial">Tous les jours, Maison Popcorn cuisine le maïs. Délicatement et soigneusement, il éclate.</p>
        <a routerLink="/recettes" class="btn btn-contour">Découvrir nos saveurs</a>
      </div>
      <div class="galerie">
        @for (p of photos.galerie; track p.src; let i = $index) {
          <!-- class="flotte" : la photo s'élève légèrement au survol ; l'image zoome doucement -->
          <figure class="tuile flotte revele" [class.decalee]="i % 2 === 1">
            <img [src]="p.src" [alt]="p.nom" loading="lazy" />
            <figcaption>{{ p.nom }}</figcaption>
          </figure>
        }
      </div>
    </section>

    <!-- ============ 3. NOS TINBOXES ============ -->
    <section class="section">
      <h2 class="centre revele">Nos Tinboxes</h2>
      <p class="centre muted intro revele">Trois formats, 2 à 3 saveurs à choisir, et un message de votre main.</p>
      <div class="formats">
        @for (f of formats; track f.nomBoite) {
          <article class="carte format flotte revele">
            <div class="format-photo">
              <img [src]="photos.tinboxes[f.nomBoite]" [alt]="'Tinbox ' + f.nomBoite" loading="lazy" />
            </div>
            <div class="format-corps">
              <h3>{{ f.nomBoite }}</h3>
              <p class="litres">{{ f.volumeLitres | volumeLitres }}</p>
              <p class="muted">{{ descriptions[f.nomBoite] }}</p>
              <div class="format-bas">
                <strong class="prix">{{ f.prix }} €</strong>
                <!-- queryParams : le configurateur pré-sélectionne ce format -->
                <a routerLink="/composer" [queryParams]="{ format: f.nomBoite }" class="btn btn-petit">Composer</a>
              </div>
            </div>
          </article>
        }
      </div>
    </section>
  `,
  styles: [`
    /* ----- HERO : fond pleine largeur (on "sort" du .container avec les marges négatives) ----- */
    .hero {
      margin: -2.5rem calc(50% - 50vw) 0;
      min-height: min(82vh, 760px);
      display: flex; align-items: center; position: relative; overflow: hidden;
      /* dégradé crème -> rose poudré, avec un halo doré doux */
      background:
        radial-gradient(circle at 88% 15%, rgba(197,155,39,.25), transparent 42%),
        radial-gradient(circle at 8% 95%, rgba(232,180,170,.5), transparent 50%),
        linear-gradient(135deg, #F5EFE6 0%, #F6E4DC 100%);
    }
    /* texture : fin quadrillage de points */
    .hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(rgba(26,34,56,.07) 1px, transparent 1.5px) 0 0 / 20px 20px; pointer-events: none; }
    .hero-contenu { position: relative; max-width: 1120px; width: 100%; margin: 0 auto; padding: 3rem 1.25rem; display: grid; grid-template-columns: 1.15fr 1fr; gap: 3rem; align-items: center; }
    .hero h1 { text-transform: uppercase; letter-spacing: .04em; font-size: clamp(2.4rem, 5.6vw, 4.4rem); line-height: 1.08; margin-bottom: 1rem; }
    .sous-titre { font-family: var(--police-titre); font-style: italic; font-size: clamp(1.15rem, 2vw, 1.5rem); color: var(--texte); margin-bottom: 2rem; }
    .btn-grand { padding: .95rem 2.2rem; font-size: 1.02rem; }
    .hero-image { position: relative; justify-self: center; width: min(100%, 420px); }
    .arche { aspect-ratio: 4 / 5; border-radius: 999px 999px 28px 28px; overflow: hidden; background: #E9E3D3; box-shadow: 0 30px 60px rgba(26,34,56,.22), 0 8px 18px rgba(26,34,56,.1); border: 6px solid #fff; }
    .arche img { width: 100%; height: 100%; object-fit: cover; object-position: center 38%; display: block; }
    .vignette { position: absolute; right: -1.6rem; bottom: 3.2rem; width: 132px; aspect-ratio: 1; border-radius: 50%; overflow: hidden; background: #E9E3D3; border: 4px solid #fff; box-shadow: 0 14px 30px rgba(26,34,56,.22); }
    .vignette img { width: 100%; height: 100%; object-fit: cover; object-position: center 36%; display: block; }
    .macaron { position: absolute; left: -1.5rem; bottom: 2.5rem; background: var(--primaire); color: #fff; width: 104px; height: 104px; border-radius: 50%; display: grid; place-items: center; text-align: center; font-family: var(--police-titre); font-size: .95rem; line-height: 1.2; border: 2px solid var(--accent); box-shadow: var(--ombre-haute); }

    /* ----- Section "Nos recettes" ----- */
    .recettes { display: grid; grid-template-columns: 1fr 1.2fr; gap: 4rem; align-items: center; }
    .editorial { font-family: var(--police-titre); font-size: clamp(1.3rem, 2.4vw, 1.75rem); line-height: 1.4; color: var(--primaire); margin: 1rem 0 2rem; }
    .galerie { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
    .tuile { position: relative; margin: 0; border-radius: 18px; overflow: hidden; aspect-ratio: 4 / 5; box-shadow: 0 14px 30px rgba(26,34,56,.16), 0 3px 8px rgba(26,34,56,.08); background: #F0E7D5; }
    /* Décalage éditorial de la 2e colonne : on utilise margin (et non transform) pour ne pas gêner l'effet de survol */
    .tuile.decalee { margin-top: 1.75rem; }
    .tuile img { width: 100%; height: 100%; object-fit: cover; object-position: center 38%; display: block; transition: transform .7s cubic-bezier(.2,.7,.2,1); }
    .tuile:hover img { transform: scale(1.05); }
    .tuile figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 2rem 1rem .9rem; color: #fff; font-family: var(--police-titre); font-size: 1rem; background: linear-gradient(transparent, rgba(26,34,56,.7)); }

    /* ----- Section "Nos Tinboxes" ----- */
    .centre { text-align: center; margin-left: auto; margin-right: auto; }
    .intro { margin-bottom: 2.5rem; }
    .formats { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.75rem; }
    .format { padding: 0; overflow: hidden; }
    .format-photo { aspect-ratio: 4 / 3; overflow: hidden; background: #E9E3D3; }
    .format-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 36%; transition: transform .7s cubic-bezier(.2,.7,.2,1); }
    .format:hover .format-photo img { transform: scale(1.05); }
    .format-corps { padding: 1.4rem 1.5rem 1.6rem; }
    .litres { font-family: var(--police-titre); font-size: 1.6rem; color: var(--accent-fonce); margin: 0 0 .5rem; }
    .format-bas { display: flex; justify-content: space-between; align-items: center; margin-top: 1.1rem; }
    .prix { font-size: 1.25rem; color: var(--primaire); }

    @media (max-width: 860px) {
      .hero-contenu, .recettes { grid-template-columns: 1fr; gap: 2.5rem; }
      .macaron { left: 0; }
    }
  `],
})
export class HomeComponent {
  photos = PHOTOS;
  formats = FORMATS;
  descriptions: Record<string, string> = {
    Junior: 'La pause gourmande, idéale pour offrir ou se faire plaisir.',
    Classic: 'Le format à partager, notre best-seller.',
    Corporate: 'Pour les équipes, les cadeaux clients et les grandes occasions.',
  };
}
