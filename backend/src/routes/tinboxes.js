// CRUD complet sur les Tinboxes.
//  - POST public : un client passe commande
//  - GET / PUT / DELETE : réservés à l'admin (gestion des commandes)
const router = require('express').Router();
const { Tinbox, Recette } = require('../models');
const verifierAdmin = require('../middlewares/auth');

const inclureRecettes = [{ model: Recette, as: 'recettes', through: { attributes: [] } }];

// Règle métier (aussi vérifiée côté Angular) : 2 à 3 saveurs par Tinbox
function verifierSaveurs(ids) {
  if (!Array.isArray(ids) || ids.length < 2 || ids.length > 3) {
    throw Object.assign(new Error('Une Tinbox doit contenir entre 2 et 3 saveurs'), { status: 400 });
  }
}

async function trouverOu404(id) {
  const t = await Tinbox.findByPk(id, { include: inclureRecettes });
  if (!t) throw Object.assign(new Error('Tinbox introuvable'), { status: 404 });
  return t;
}

router.get('/', verifierAdmin, async (req, res, next) => {
  try { res.json(await Tinbox.findAll({ include: inclureRecettes, order: [['id', 'DESC']] })); }
  catch (e) { next(e); }
});

router.get('/:id', verifierAdmin, async (req, res, next) => {
  try { res.json(await trouverOu404(req.params.id)); } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const { recetteIds, ...donnees } = req.body;
    verifierSaveurs(recetteIds);
    const tinbox = await Tinbox.create(donnees);
    await tinbox.setRecettes(recetteIds); // remplit la table de jointure
    res.status(201).json(await trouverOu404(tinbox.id));
  } catch (e) { next(e); }
});

router.put('/:id', verifierAdmin, async (req, res, next) => {
  try {
    const tinbox = await trouverOu404(req.params.id);
    const { recetteIds, ...donnees } = req.body;
    await tinbox.update(donnees);
    if (recetteIds) { verifierSaveurs(recetteIds); await tinbox.setRecettes(recetteIds); }
    res.json(await trouverOu404(tinbox.id));
  } catch (e) { next(e); }
});

router.delete('/:id', verifierAdmin, async (req, res, next) => {
  try {
    const tinbox = await trouverOu404(req.params.id);
    await tinbox.destroy();
    res.status(204).send();
  } catch (e) { next(e); }
});

module.exports = router;
