function checkIdMiddleware(req, res, next) {
  const { id } = req.params;
  if (/[0-9]{1,}/.test(id)) {
    res.send(`OK ${req.url}`);
  } else {
    next(new Error("id n'est pas un entier")); // erreur capturée par le middleware global d'Express
  }
}

module.exports = {
  checkIdMiddleware,
};
