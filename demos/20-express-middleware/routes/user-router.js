const express = require("express");
const router = express.Router();
// Middleware qui vérifie toutes les routes qui ont un paramètre nommé login
router.param("login", function (req, res, next) {
  if (req.params.login.length > 3) {
    next(); // transmet la requête à la prochaine route qui match cad qui un paramètre nommé login
  } else {
    next(new Error("login doit avoir au moins 3 caractères")); // erreur capturée par le middleware global d'Express
  }
});

/* GET users listing. */
router.get("/", function (req, res, next) {
  res.send("respond with a resource");
});

router.get("/society", function (req, res, next) {
  res.send(`OK ${req.url}`);
});

router.get("/society/:login", function (req, res, next) {
  res.send(`OK ${req.url}`);
});

router.get("/:id", function (req, res, next) {
  // Gestion interne du paramètre pour vérifier qu'il est au bon format
  const { id } = req.params;
  if (/[0-9]{1,}/.test(id)) {
    res.send(`OK ${req.url}`);
  } else {
    next(new Error("id n'est pas un entier")); // erreur capturée par le middleware global d'Express
  }
});

module.exports = router;
