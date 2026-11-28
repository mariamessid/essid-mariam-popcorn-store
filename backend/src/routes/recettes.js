// CRUD complet sur les Recettes. Lecture publique, écriture réservée à l'admin.
const router = require('express').Router();
const { Recette } = require('../models');
const verifierAdmin = require('../middlewares/auth');

// Utilitaire : renvoie la recette ou déclenche une erreur 404
async function trouverOu404(id) {
  const recette = await Recette.findByPk(id);
  if (!recette) throw Object.assign(new Error('Recette introuvable'), { status: 404 });
  return recette;
}

// READ (liste) : filtres optionnels ?categorie=Sucré&disponible=true
router.get('/', async (req, res, next) => {
  try {
    const where = {};
    if (req.query.categorie) where.categorie = req.query.categorie;
    if (req.query.disponible) where.disponible = req.query.disponible === 'true';
    res.json(await Recette.findAll({ where, order: [['id', 'ASC']] }));
  } catch (e) { next(e); }
});

// READ (détail)
router.get('/:id', async (req, res, next) => {
  try { res.json(await trouverOu404(req.params.id)); } catch (e) { next(e); }
});

// CREATE
router.post('/', verifierAdmin, async (req, res, next) => {
  try { res.status(201).json(await Recette.create(req.body)); } catch (e) { next(e); }
});

// UPDATE
router.put('/:id', verifierAdmin, async (req, res, next) => {
  try {
    const recette = await trouverOu404(req.params.id);
    res.json(await recette.update(req.body));
  } catch (e) { next(e); }
});

// DELETE
router.delete('/:id', verifierAdmin, async (req, res, next) => {
  try {
    const recette = await trouverOu404(req.params.id);
    await recette.destroy();
    res.status(204).send();
  } catch (e) { next(e); }
});

module.exports = router;
