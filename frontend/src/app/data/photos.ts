// Photos du site : vos photos personnelles, servies depuis frontend/public/images/
// (Angular copie le dossier "public" à la racine du site : /images/xxx.jpg).
// Pour changer une image du site, modifiez UNIQUEMENT ce fichier.
// Format des photos : portrait 4:5 sur fond beige (d'où les cadres aspect-ratio: 4/5).
const img = (fichier: string) => `/images/${fichier}`;

export interface PhotoGalerie { src: string; nom: string; }

export const PHOTOS = {
  // Bandeau d'accueil : photo principale + petite vignette flottante
  hero: img('caramel-beurre-sale.jpg'),
  heroSecondaire: img('chocolat-au-lait.jpg'),
  // Galerie éditoriale « Nos recettes »
  galerie: [
    { src: img('caramel-amande-cajou.jpg'), nom: 'Caramel, Amande & Noix de Cajou' },
    { src: img('chocolat-noir.jpg'), nom: 'Chocolat Noir Intense' },
    { src: img('chevre.jpg'), nom: 'Fromage de Chèvre' },
    { src: img('speculoos.png'), nom: 'Spéculoos Croquant' },
  ] as PhotoGalerie[],
  // Une photo par format de Tinbox
  tinboxes: {
    Junior: img('caramel-cacahuete.jpg'),
    Classic: img('chocolat-au-lait.jpg'),
    Corporate: img('chocolat-noir.jpg'),
  } as Record<string, string>,
};
