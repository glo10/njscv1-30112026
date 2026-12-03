export const validateTeamMiddleware = (req, res, next) => {
  // Attention ici au niveau sécurité c'est light, il faudrait renforcer avec un control plus strict sur les données reçues
  const { name, country } = req.body;
  if (req.method === "POST" && !req.body) {
    return res.status(400).json({
      message: "name, country are required",
      success: false,
    });
  }

  // TODO mutualiser vérifs name et country dont le code est similaire
  if (!name || typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({
      message: "name is required",
      success: false,
    });
  }

  if (!country || typeof country !== "string" || country.trim() === "") {
    return res.status(400).json({
      message: "country is required",
      success: false,
    });
  }

  req.body.name = name.trim();
  req.body.country = country.trim();
  req.team = { ...req.team, name, country };
  if(!req.team.id) {
    req.team.id = Math.floor(Math.random()*10000000)
  }

  next();
};

// Middleware pour vérifier que l'id est un entier
export const checkIdMiddleware = (req, res, next) => {
  const id = req.params.id;
  req.team = { ...req.team, id };
  if (!/\d+/.test(id)) {
    res.status(400).send({ success: false, message: `${id} must be a number` });
  } else {
    next();
  }
};
