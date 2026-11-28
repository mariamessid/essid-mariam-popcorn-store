// Middleware Express = fonction (req, res, next) exécutée AVANT le contrôleur.
// Celui-ci vérifie le jeton JWT envoyé dans l'en-tête "Authorization: Bearer <token>".
const jwt = require('jsonwebtoken');

module.exports = function verifierAdmin(req, res, next) {
  const entete = req.headers.authorization || '';
  const token = entete.startsWith('Bearer ') ? entete.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Authentification requise' });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // lève une erreur si invalide/expiré
    next(); // on passe au middleware / contrôleur suivant
  } catch {
    res.status(401).json({ message: 'Jeton invalide ou expiré' });
  }
};
