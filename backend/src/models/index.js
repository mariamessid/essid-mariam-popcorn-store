// Définition des modèles (= tables) et de leurs relations.
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// ---- Entité 1 : Recette (une saveur de popcorn) ----
const Recette = sequelize.define('Recette', {
  nom: { type: DataTypes.STRING, allowNull: false },
  categorie: { type: DataTypes.ENUM('Sucré', 'Salé', 'Édition limitée'), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  ingredients: { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] }, // tableau natif PostgreSQL
  allergenes: { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] },
  disponible: { type: DataTypes.BOOLEAN, defaultValue: true },
  imageUrl: { type: DataTypes.STRING, allowNull: true },
});

// ---- Entité 2 : Tinbox (une boîte commandée / personnalisée) ----
const Tinbox = sequelize.define('Tinbox', {
  nomBoite: { type: DataTypes.ENUM('Junior', 'Classic', 'Corporate'), allowNull: false },
  volumeLitres: { type: DataTypes.FLOAT, allowNull: false },
  prix: { type: DataTypes.FLOAT, allowNull: false },
  messagePersonnalise: { type: DataTypes.STRING, allowNull: true },
  clientEmail: { type: DataTypes.STRING, allowNull: false, validate: { isEmail: true } },
  statut: {
    type: DataTypes.ENUM('En attente', 'En préparation', 'Expédiée', 'Livrée'),
    defaultValue: 'En attente',
  },
});

// Relation plusieurs-à-plusieurs : une Tinbox contient 2-3 Recettes,
// une Recette peut apparaître dans plusieurs Tinbox. Sequelize crée la table
// de jointure "tinbox_recettes" automatiquement.
Tinbox.belongsToMany(Recette, { through: 'tinbox_recettes', as: 'recettes' });
Recette.belongsToMany(Tinbox, { through: 'tinbox_recettes', as: 'tinboxes' });

module.exports = { sequelize, Recette, Tinbox };
