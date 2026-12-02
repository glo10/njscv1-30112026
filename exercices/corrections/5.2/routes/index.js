var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Exercice 5.2 : refactoring MVC et middlewares' });
});

module.exports = router;
