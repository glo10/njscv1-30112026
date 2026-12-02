const model = require("../models/user-model");

function findAll(_, res, next) {
  model.findAll()
  .then((users) => {
    res.render("users/list", { users });
  }).catch(() => {
    next(new Error('Impossible de récupérer les utilisateurs'))
  });
}

const findOne = async (req, res, next) => {
  model.findOne(req.login) // req.login a été ajoutée précéd. par le middleware checkLoginMiddleware()
  .then((user) => {
    res.render("users/single", { user });
  }).catch(() => {
    next(new Error(`Impossible de recup user avec ce login ${login}`))
  });
};

module.exports = {
  findAll,
  findOne,
};
