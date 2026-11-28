// Point d'entrée : connecte la base, crée les tables, insère le seed, démarre le serveur.
const app = require('./app');
const { sequelize } = require('./models');
const { seedIfEmpty } = require('./seed');

const PORT = process.env.PORT || 3000;

async function demarrer() {
  // Petites tentatives de reconnexion si PostgreSQL démarre un peu plus lentement
  for (let essai = 1; essai <= 10; essai++) {
    try {
      await sequelize.authenticate();
      break;
    } catch (e) {
      console.log(`⏳ Base indisponible (essai ${essai}/10)...`);
      if (essai === 10) throw e;
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  await sequelize.sync();   // crée les tables si elles n'existent pas
  await seedIfEmpty();
  app.listen(PORT, () => console.log(`🍿 API prête : http://localhost:${PORT}/swagger`));
}

demarrer().catch((e) => { console.error(e); process.exit(1); });
