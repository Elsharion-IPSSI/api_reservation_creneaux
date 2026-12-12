const errorHandler = (err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON invalide dans le corps de la requête.' });
  }
  console.error(err);
  return res.status(500).json({ error: 'Erreur interne du serveur.' });
};

module.exports = errorHandler;