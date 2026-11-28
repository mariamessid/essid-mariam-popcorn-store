// Données initiales : les 7 recettes de Maison Popcorn, avec leurs photos locales.
// Les images sont servies par le frontend (Nginx) : /images/<fichier> (dossier frontend/public/images).
const { Recette } = require('./models');

const RECETTES = [
  {
    nom: 'Caramel, Amande & Noix de Cajou', categorie: 'Sucré', disponible: true,
    imageUrl: '/images/caramel-amande-cajou.jpg',
    description: "Un caramel doré au beurre, enrobé d'amandes croquantes et de noix de cajou grillées. Une recette généreuse, entre douceur fondante et noix croustillantes.",
    ingredients: ['Maïs', 'Sucre de canne', 'Beurre', 'Amandes', 'Noix de cajou', 'Fleur de sel'],
    allergenes: ['Lait', 'Fruits à coque'],
  },
  {
    nom: 'Caramel Beurre Salé', categorie: 'Sucré', disponible: true,
    imageUrl: '/images/caramel-beurre-sale.jpg',
    description: "Notre grand classique : un caramel onctueux au beurre demi-sel, cuit lentement en petite quantité, avec une pointe de fleur de sel qui réveille la gourmandise.",
    ingredients: ['Maïs', 'Sucre de canne', 'Beurre demi-sel', 'Crème', 'Fleur de sel'],
    allergenes: ['Lait'],
  },
  {
    nom: 'Caramel & Cacahuète Grillée', categorie: 'Sucré', disponible: true,
    imageUrl: '/images/caramel-cacahuete.jpg',
    description: "Le croquant de la cacahuète grillée à la poêle, enrobé d'un caramel brun et légèrement salé. Une recette rassurante, addictive, qui rappelle les confiseries d'enfance.",
    ingredients: ['Maïs', 'Sucre de canne', 'Beurre', 'Cacahuètes grillées', 'Sel'],
    allergenes: ['Lait', 'Arachides'],
  },
  {
    nom: 'Chocolat au Lait Fondant', categorie: 'Sucré', disponible: true,
    imageUrl: '/images/chocolat-au-lait.jpg',
    description: "Chaque grain est enrobé d'un chocolat au lait lisse et fondant, pour une douceur crémeuse qui rappelle la tablette de chocolat qu'on se partage.",
    ingredients: ['Maïs', 'Chocolat au lait', 'Beurre de cacao', 'Lait en poudre'],
    allergenes: ['Lait', 'Soja'],
  },
  {
    nom: 'Chocolat Noir Intense', categorie: 'Sucré', disponible: true,
    imageUrl: '/images/chocolat-noir.jpg',
    description: "Un enrobage de chocolat noir profond, légèrement amer, pour les gourmands exigeants. Le contraste avec le maïs aérien est saisissant.",
    ingredients: ['Maïs', 'Chocolat noir 70 %', 'Beurre de cacao'],
    allergenes: ['Soja', 'Traces de lait'],
  },
  {
    nom: 'Fromage de Chèvre', categorie: 'Salé', disponible: true,
    imageUrl: '/images/chevre.jpg',
    description: "La version salée de la maison : un fromage de chèvre frais et acidulé, relevé d'herbes aromatiques. Parfait pour l'apéritif, avec un verre de vin blanc.",
    ingredients: ['Maïs', 'Fromage de chèvre', 'Herbes aromatiques', "Huile d'olive", 'Sel'],
    allergenes: ['Lait'],
  },
  {
    nom: 'Spéculoos Croquant', categorie: 'Édition limitée', disponible: true,
    imageUrl: '/images/speculoos.png',
    description: "Notre édition limitée : un caramel aux épices de Noël, relevé de morceaux de spéculoos qui craquent sous la dent. Disponible le temps d'une saison.",
    ingredients: ['Maïs', 'Sucre', 'Beurre', 'Spéculoos', 'Cannelle'],
    allergenes: ['Gluten (blé)', 'Lait'],
  },
];

// Recettes des anciennes versions du projet : supprimées automatiquement
// pour ne pas se mélanger avec vos 7 recettes (migration sans "docker compose down -v").
const ANCIENNES_RECETTES = [
  'Caramel beurre salé', 'Chocolat noir 70 %', 'Vanille de Madagascar', "Pistache & fleur d'oranger",
  'Parmesan & romarin', "Piment d'Espelette", 'Truffe noire', 'Marron glacé de Noël',
];

async function seedIfEmpty() {
  // 1) Nettoyage des anciennes recettes d'exemple (les liens avec les Tinbox sont supprimés en cascade)
  const supprimees = await Recette.destroy({ where: { nom: ANCIENNES_RECETTES } });
  if (supprimees > 0) console.log(`🧹 Seed : ${supprimees} ancienne(s) recette(s) supprimée(s)`);

  // 2) Pour chacune des 7 recettes : on la crée si elle n'existe pas, sinon on corrige
  //    seulement la photo si elle est vide ou pointe vers une ancienne URL externe (http...).
  //    Les modifications faites depuis l'admin (texte, disponibilité...) sont donc conservées.
  for (const r of RECETTES) {
    const existante = await Recette.findOne({ where: { nom: r.nom } });
    if (!existante) {
      await Recette.create(r);
      console.log(`🌱 Seed : recette « ${r.nom} » créée`);
    } else if (!existante.imageUrl || existante.imageUrl.startsWith('http')) {
      await existante.update({ imageUrl: r.imageUrl });
    }
  }
}

module.exports = { seedIfEmpty };
