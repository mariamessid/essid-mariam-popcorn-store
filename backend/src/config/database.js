// Connexion à PostgreSQL via Sequelize (ORM : on manipule des objets JS, pas du SQL brut).
// Aucun secret en dur : tout vient des variables d'environnement (docker-compose / .env).
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false, // passez à console.log pour voir le SQL généré
  }
);

module.exports = sequelize;
