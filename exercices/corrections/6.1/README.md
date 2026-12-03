# Correction exercice 6.1 : API ligue de champions et base de données

Projet express avec l'utilisation du module *express* et le standard ECMAScript.
Express a été installé avec `npm i express` et pas la CLI

**PS: le fait d'avoir séparé l'application de manière modulaire, seule la couche modèle a été modifiée par rapport à l'exercice 5.3 pour remplacer le stockage local dans un fichier JSON par une base de données MongoDB**

## Lancement du projet

1. `npm install`
2. `npm run dev`

---

## Pour générer la documentation de votre API

- Via les modules suivants avec Express
    - [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc/tree/master)
    - [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express)
    - [Article sur l'utilisation de swagger et express](https://dev.to/qbentil/swagger-express-documenting-your-nodejs-rest-api-4lj7)

---

## Fichiers sources

<!-- AUTO-GENERATED -->

### exercices/corrections/6.1

#### `exercices/corrections/6.1/app.js`

```javascript
import express from 'express'

import indexRouter from './routes/index-router.js'
import  teamsRouter from './routes/team-router.js'
import { connect } from './models/connect.js';

const app = express();
// Middleware qui transforme req.body en objet JS donc évite par la suite de faire req.on('data'), req.on('end') et JSON.parse()
app.use(express.json());
/**
 * Middleware qui transforme les données envoyés par un formulaire avec 
 * l'en-tête application/x-www-form-urlencoded en clé=valeur accessible depuis req.body
 */
app.use(express.urlencoded({ extended: false }));
// Middleware qui définie tout ce qu'on autorise (les méthodes, les clients (navigateur, terminal, etc.))
app.use((_, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});
// pour isoler les tests avec une connexion à une autre bdd propre pour celles-ci
if(process.env.NODE_ENV == 'dev' || process.env.NODE_ENV === 'production') {
  await connect()
}
app.use('/', indexRouter);
app.use('/teams', teamsRouter);

export default app

```

#### `exercices/corrections/6.1/controllers/index-controller.js`

```javascript
import { documentation } from "../models/index-model.js";
export const getDocumentation = (_, res) => {
  res.json({ routes: documentation, version: "2.3.0" });
};
```

#### `exercices/corrections/6.1/controllers/teams-controller.js`

```javascript
import { teamRepository as model } from '../repositories/index.js'
export const findAll = (_, res) => {
  model
    .findAll()
    .then((teams) => res.status(200).json(teams))
    .catch(() => {
      res.status(500).json({ message: "Teams not found", success: false });
    });
};

export const findOne = (req, res) => {
  const { id } = req.params;
  model
    .findOne(id)
    .then((team) => {
      if (team && team.id) {
        res.status(200).json(team);
      } else {
        throw new Error(`Team with id ${id} not found`);
      }
    })
    .catch((error) => {
      res.status(404).json({ message: error.message, success: false });
    });
};

export const save = async (req, res) => {
  const { team } = req; // team sera ajouté par middleware validateTeamMiddleware()
  model
    .save(team)
    .then((newTeam) => {
      if(newTeam) {
        res.status(201).json(newTeam)
      } else {
        throw new Error(`Impossible to create team ${team.toString()}`)
      }
    })
    .catch((error) => {
      res.status(500).json({
        message: `Cannot save team ${team.toString()}`,
        success: false,
      });
    });
};

export async function patch(id, partialData) {
  id = Number(id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid team id");
  }

  if (
    !partialData ||
    typeof partialData !== "object" ||
    Array.isArray(partialData)
  ) {
    throw new Error("Invalid team data");
  }

  const content = await readFile(filename, "utf8");
  const teams = JSON.parse(content);

  const index = teams.findIndex((t) => Number(t.id) === id);
  if (index === -1) {
    return null;
  }

  const updatedTeam = {
    ...teams[index],
    ...partialData,
    id: teams[index].id,
  };

  teams[index] = updatedTeam;
  await writeFile(filename, JSON.stringify(teams, null, 2), "utf8");
  return updatedTeam;
}

export async function update() {
  const { id } = req.params;
  id = Number(id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid team id");
  }

  if (!newData || typeof newData !== "object" || Array.isArray(newData)) {
    throw new Error("Invalid team data");
  }

  if (typeof newData.name !== "string" || newData.name.trim() === "") {
    throw new Error("Team name is required");
  }

  if (typeof newData.country !== "string" || newData.country.trim() === "") {
    throw new Error("Team country is required");
  }

  // Attention idéalement vérifier ici req.body
  model
    .update(id, req.body)
    .then((result) => {
      if (result && result.team) {
        res.status(200).json(team);
      } else {
        throw new Error("Team not found");
      }
    })
    .catch(({ message }) => {
      res.status(400).json({
        message,
        success: false,
      });
    });
}

```

#### `exercices/corrections/6.1/index.js`

```javascript
import app from './app.js'
process.loadEnvFile()
const PORT = process.env.PORT || 5300
app.listen(PORT, () => {
  console.info(`API on http://localhost:${PORT}`)
})
```

#### `exercices/corrections/6.1/middlewares/team-middleware.js`

```javascript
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

```

#### `exercices/corrections/6.1/models/connect.js`

```javascript
import mongoose from "mongoose";

export async function connect(url = null, options = {}) {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const targetUrl = url || process.env.DB_LOCAL;
  if (!targetUrl) {
    throw new Error("Aucune URL MongoDB ou process.env.DB_LOCAL est fournie");
  }

  await mongoose.connect(targetUrl, options);
  return mongoose.connection;
}
```

#### `exercices/corrections/6.1/models/index-model.js`

```javascript
import { resolve, dirname} from "node:path";
import { fileURLToPath } from "node:url";

process.loadEnvFile(resolve(dirname(fileURLToPath(import.meta.url)), '..', '.env'));
const { PORT } = process.env;
export const documentation = [
  {
    route: "/teams",
    method: "GET",
    description: "GET teams",
    example: `GET http://localhost:${PORT}/teams`,
  },
  {
    route: "/teams/:id",
    method: "GET",
    description: "Get one team",
    schema: {
      id: "String",
    },
    example: `GET http://localhost:${PORT}/teams/1`,
  },
  {
    route: "/teams",
    method: "POST",
    description: "Add a new team",
    schema: {
      type: "application/json",
      body: {
        name: "string",
        country: "string",
      },
    },
    example: `POST http://localhost:${PORT}/teams body : { "name": "Marseille",  "country": "France" }`,
  },
  {
    route: "/teams/:id",
    method: "PUT",
    description: "Update the team from id",
    schema: {
      type: "application/json",
      body: {
        name: "string",
        country: "string",
      },
    },
    example: `PUT http://localhost:${PORT}/teams/1 body : { "name": "PSG",  "country": "France" }`,
  }
  //...etc.
];

```

#### `exercices/corrections/6.1/models/schemas/game-model.js`

```javascript
import { Schema, model } from "mongoose";

export default model("Game",  Schema({
  home: { type: String, required: true },
  away: { type: String, required: true },
  score: { type: String, required: true },
  at: { type: Date, required: true },
}));

```

#### `exercices/corrections/6.1/models/schemas/player-model.js`

```javascript
import { Schema, model } from "mongoose";

export default model("Player", Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  number: { type: Number, required: true, unique: true },
}));

```

#### `exercices/corrections/6.1/models/schemas/team-model.js`

```javascript
import { Schema, model } from "mongoose";
/**
 * @see vous pouvez mettre en place des middlewares https://mongoosejs.com/docs/middleware.html
 * schema.post('save', cb) // post : après la sauvegarde , cb = callback function
 * schema.pre('save, cb)  // pre: avant la sauvegarde
 */
export default model(
  "Team",
  Schema({
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true, unique: true },
    country: { type: String, required: true },
    // players: [
    //   {
    //     type: Schema.Types.ObjectId,
    //     ref: 'Player' // Player = nom du modèle qu'on a définit dans models/player.js
    //   }
    // ]
  }),
);

```

#### `exercices/corrections/6.1/package.json`

```json
{
  "name": "6.1",
  "version": "1.0.0",
  "description": "Champions league API",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "test": "vitest",
    "start": "node index.js",
    "dev": "node --watch index.js",
    "add:team": "curl -w \"\\n\" -X POST http://localhost:6100/teams -H \"Content-Type: application/json\" -d \"{\\\"name\\\":\\\"PSG\\\",\\\"country\\\":\\\"France\\\"}\"",
    "find:one": "curl -w \"\\n\" http://localhost:6100/teams/8354455",
    "find:all": "curl -i http://localhost:6100/teams"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "express": "^5.3.0",
    "mongoose": "^9.13.1"
  },
  "devDependencies": {
    "cypress": "^16.5.0",
    "supertest": "^7.3.2",
    "vitest": "^5.1.2"
  }
}
```

#### `exercices/corrections/6.1/repositories/generic-repository.js`

```javascript
export default class GenericRepository {
  constructor(model) {
    this.model = model;
  }

  async save(entity) {
    return this.model.create(entity);
  }

  async findAll() {
    return this.model.find().then((results) => results);
  }

  async findOne(objFilter) {
    return this.model.findOne(objFilter).then((entity) => {
      if (entity && entity._id) return entity;
      return { message: `Document ${objFilter.toString()} does not exist` };
    });
  }

  async updateOne(objFilter) {
    return this.model.updateOne(objFilter).then((entity) => {
      if (entity && entity._id) return entity;
      return {
        message: `Document ${objFilter.toString()} does not exist`,
      };
    });
  }
}

```

#### `exercices/corrections/6.1/repositories/index.js`

```javascript
import TeamModel from "../models/schemas/team-model.js";
import TeamRepository from "./team-repository.js";
export const teamRepository = new TeamRepository(TeamModel);

```

#### `exercices/corrections/6.1/repositories/team-repository.js`

```javascript
import GenericRepository from "./generic-repository.js";

export default class TeamRepository extends GenericRepository {
  constructor(model) {
    super(model);
  }

  async findOne(id) {
    const filter =  { id }
    return super.findOne(filter)
  }
}
```

#### `exercices/corrections/6.1/routes/game-router.js`

```javascript
import express from "express";
const gamesRouter = express.Router();

// TODO : complete
gamesRouter.get("/", (_, res) => {
  const games = [
    { id: "", home: "", away: "", score: "", date: "" },
    { id: "", home: "", away: "", score: "", date: "" },
  ];
  res.status(200).send(games);
});

gamesRouter.get("/", (_, res) => {
  const games = [
    { id: "", home: "", away: "", score: "", date: "" },
    { id: "", home: "", away: "", score: "", date: "" },
  ];
  res.status(200).send(games);
});

gamesRouter.get("/search", (req, res) => {
  const games = [
    { id: "", home: "", away: "", score: "", date: "" },
    { id: "", home: "", away: "", score: "", date: "" },
  ];
  const gamesByTeam = games.filter(
    (t) => t.home === req.query.team || t.away === req.query.team,
  );
  res.status(200).send(gamesByTeam);
});

gamesRouter.post("/", (_, res) => {
  const game = { id: "", home: "", away: "", score: "", date: "" };
  res.status(201).send(game);
});

gamesRouter.put("/:id", (_, res) => {
  const game = {
    data: { id: "", home: "", away: "", score: "", date: "" },
    updated: true,
  };
  res.status(200).send(game);
});

export default gamesRouter;

```

#### `exercices/corrections/6.1/routes/index-router.js`

```javascript
import express from 'express'
import { getDocumentation } from '../controllers/index-controller.js'
const indexRouter = express.Router()
indexRouter.get('/', getDocumentation)
export default indexRouter
```

#### `exercices/corrections/6.1/routes/team-router.js`

```javascript
import express from "express";

import { checkIdMiddleware, validateTeamMiddleware } from "../middlewares/team-middleware.js";
import { findAll, findOne, save } from "../controllers/teams-controller.js";
const teamsRouter = express.Router(); // Création du router

teamsRouter.get("/", findAll);
teamsRouter.get("/:id", checkIdMiddleware, findOne);
teamsRouter.post("/", validateTeamMiddleware, save);
export default teamsRouter;

```

#### `exercices/corrections/6.1/tests/app.test.js`

```javascript
import { describe, it, expect } from 'vitest'
import request from 'supertest'
import app from '../app.js'

// describe() décrit une suite de tests
describe("Testing route GET /teams/:id", () => {
  // it() ou son alias test() effectue le test avec une assertion
  it.todo("Should have 404 when id is not numeric");
  it.todo("Should have 200 when id is numeric")
});

describe("Testing route GET /teams", () => {
  it("Should have status 200", () => {
    // AAA
    // Arrange = preparer l'environnement nécessaire pour tester
    // Act = appeler vos fonctions ou réaliser l'action à tester
    // Assert = vérifications (vérifier que le résultat obtenu = résultat attendu)
    return request(app) // arrange
    .get('/teams') // act 
    .expect(200) // assert
  });

  it("Should have JSON data", () => {
    return request(app)
    .get('/teams')
    .expect('Content-Type', /json/)
  });

  it("Should have content a collection(array) of teams", async () => {
    const response = await request(app)
      .get('/teams')
      expect(Array.isArray(response.body)).toBe(true)
  });
});

describe.todo("Testing route POST /teams");

```

<!-- END AUTO-GENERATED -->