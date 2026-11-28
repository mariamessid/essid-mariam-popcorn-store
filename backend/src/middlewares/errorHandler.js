// Middleware d'erreurs : Express le reconnaît grâce à ses 4 paramètres.
// Il centralise le format des erreurs renvoyées au frontend : { message }.
module.exports = function errorHandler(err, req, res, next) {
  console.error('❌', err.message);
  // Erreurs de validation Sequelize (email invalide, champ manquant...) -> 400
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeDatabaseError') {
    return res.status(400).json({ message: err.errors?.[0]?.message || err.message });
  }
  res.status(err.status || 500).json({ message: err.message || 'Erreur interne du serveur' });
};
