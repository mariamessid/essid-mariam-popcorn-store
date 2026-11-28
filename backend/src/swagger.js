// Spécification OpenAPI 3 : décrit chaque endpoint (paramètres, corps, codes de réponse).
// swagger-ui-express la transforme en page interactive sur /swagger.
const json = (schema) => ({ 'application/json': { schema } });
const ref = (n) => ({ $ref: `#/components/schemas/${n}` });
const idParam = { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'Identifiant' };
const secu = [{ bearerAuth: [] }];
const r401 = { description: 'Non authentifié (jeton manquant ou invalide)' };
const r404 = { description: 'Ressource introuvable' };
const r400 = { description: 'Données invalides' };

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Popcorn Store API', version: '1.0.0', description: 'API REST pour gérer les recettes de popcorn et les Tinboxes. Pour les routes protégées : POST /auth/login, puis bouton "Authorize" avec le jeton.' },
  servers: [{ url: '/api' }],
  tags: [{ name: 'Auth' }, { name: 'Recettes' }, { name: 'Tinboxes' }],
  paths: {
    '/auth/login': { post: { tags: ['Auth'], summary: 'Connexion administrateur',
      requestBody: { required: true, content: json({ type: 'object', required: ['email', 'password'], properties: { email: { type: 'string' }, password: { type: 'string' } } }) },
      responses: { 200: { description: 'Jeton JWT', content: json({ type: 'object', properties: { token: { type: 'string' } } }) }, 401: { description: 'Identifiants incorrects' } } } },
    '/recettes': {
      get: { tags: ['Recettes'], summary: 'Lister les recettes',
        parameters: [
          { name: 'categorie', in: 'query', schema: { type: 'string', enum: ['Sucré', 'Salé', 'Édition limitée'] } },
          { name: 'disponible', in: 'query', schema: { type: 'boolean' } }],
        responses: { 200: { description: 'Liste des recettes', content: json({ type: 'array', items: ref('Recette') }) } } },
      post: { tags: ['Recettes'], summary: 'Créer une recette (admin)', security: secu,
        requestBody: { required: true, content: json(ref('RecetteInput')) },
        responses: { 201: { description: 'Recette créée', content: json(ref('Recette')) }, 400: r400, 401: r401 } } },
    '/recettes/{id}': {
      get: { tags: ['Recettes'], summary: "Détail d'une recette", parameters: [idParam],
        responses: { 200: { description: 'La recette', content: json(ref('Recette')) }, 404: r404 } },
      put: { tags: ['Recettes'], summary: 'Modifier une recette (admin)', security: secu, parameters: [idParam],
        requestBody: { required: true, content: json(ref('RecetteInput')) },
        responses: { 200: { description: 'Recette modifiée', content: json(ref('Recette')) }, 400: r400, 401: r401, 404: r404 } },
      delete: { tags: ['Recettes'], summary: 'Supprimer une recette (admin)', security: secu, parameters: [idParam],
        responses: { 204: { description: 'Supprimée' }, 401: r401, 404: r404 } } },
    '/tinboxes': {
      get: { tags: ['Tinboxes'], summary: 'Lister les Tinboxes (admin)', security: secu,
        responses: { 200: { description: 'Liste des Tinboxes', content: json({ type: 'array', items: ref('Tinbox') }) }, 401: r401 } },
      post: { tags: ['Tinboxes'], summary: "Passer commande d'une Tinbox (public)",
        description: 'Le tableau recetteIds doit contenir 2 ou 3 identifiants.',
        requestBody: { required: true, content: json(ref('TinboxInput')) },
        responses: { 201: { description: 'Tinbox créée', content: json(ref('Tinbox')) }, 400: r400 } } },
    '/tinboxes/{id}': {
      get: { tags: ['Tinboxes'], summary: "Détail d'une Tinbox (admin)", security: secu, parameters: [idParam],
        responses: { 200: { description: 'La Tinbox', content: json(ref('Tinbox')) }, 401: r401, 404: r404 } },
      put: { tags: ['Tinboxes'], summary: 'Modifier une Tinbox, ex. son statut (admin)', security: secu, parameters: [idParam],
        requestBody: { required: true, content: json(ref('TinboxInput')) },
        responses: { 200: { description: 'Tinbox modifiée', content: json(ref('Tinbox')) }, 400: r400, 401: r401, 404: r404 } },
      delete: { tags: ['Tinboxes'], summary: 'Supprimer une Tinbox (admin)', security: secu, parameters: [idParam],
        responses: { 204: { description: 'Supprimée' }, 401: r401, 404: r404 } } },
  },
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
    schemas: {
      RecetteInput: { type: 'object', required: ['nom', 'categorie', 'description'], properties: {
        nom: { type: 'string', example: 'Caramel beurre salé' },
        categorie: { type: 'string', enum: ['Sucré', 'Salé', 'Édition limitée'] },
        description: { type: 'string' },
        ingredients: { type: 'array', items: { type: 'string' } },
        allergenes: { type: 'array', items: { type: 'string' } },
        disponible: { type: 'boolean', default: true },
        imageUrl: { type: 'string', nullable: true } } },
      Recette: { allOf: [ref('RecetteInput'), { type: 'object', properties: { id: { type: 'integer' } } }] },
      TinboxInput: { type: 'object', required: ['nomBoite', 'volumeLitres', 'prix', 'clientEmail', 'recetteIds'], properties: {
        nomBoite: { type: 'string', enum: ['Junior', 'Classic', 'Corporate'] },
        volumeLitres: { type: 'number', example: 3 },
        prix: { type: 'number', example: 39 },
        messagePersonnalise: { type: 'string' },
        clientEmail: { type: 'string', format: 'email' },
        statut: { type: 'string', enum: ['En attente', 'En préparation', 'Expédiée', 'Livrée'] },
        recetteIds: { type: 'array', minItems: 2, maxItems: 3, items: { type: 'integer' } } } },
      Tinbox: { type: 'object', properties: {
        id: { type: 'integer' }, nomBoite: { type: 'string' }, volumeLitres: { type: 'number' }, prix: { type: 'number' },
        messagePersonnalise: { type: 'string' }, clientEmail: { type: 'string' }, statut: { type: 'string' },
        recettes: { type: 'array', items: ref('Recette') } } },
    },
  },
};
