# Correction exercice 5.3 : API ligue de champions

Projet express avec l'utilisation du module *express* et le standard ECMAScript.
Express a été installé avec `npm i express` et pas la CLI

## Lancement du projet

1. `npm install`
2. `npm run dev`

---

## Pour générer la documentation de votre API

- via les modules suivants avec Express
    - [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc/tree/master)
    - [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express)
    - [Article sur l'utilisation de swagger et express](https://dev.to/qbentil/swagger-express-documenting-your-nodejs-rest-api-4lj7)

---

## Fichiers sources

<!-- AUTO-GENERATED -->

### exercices/corrections/5.3/

#### `exercices/corrections/5.3/app.js`

```javascript
import express from 'express'

import indexRouter from './routes/index.js'
import  teamsRouter from './routes/teams.js'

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

app.use('/', indexRouter);
app.use('/teams', teamsRouter);

export default app

```

#### `exercices/corrections/5.3/controllers/index-controller.js`

```javascript
import { documentation } from "../models/index-model.js";
export const getDocumentation = (_, res) => {
  res.json({ routes: documentation, version: "2.3.0" });
};
```

#### `exercices/corrections/5.3/controllers/teams-controller.js`

```javascript
import * as model from "../models/teams-model.js";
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
    .catch(({message}) => {
      res.status(404).json({ message, success: false });
    });
};

export const save = async (req, res) => {
  // team est ajouté par middleware validateTeamMiddleware() appelé par le router juste avant cette fonction
  const { team } = req; 
  model
    .save(team)
    .then((newTeam) => {
      if(newTeam) {
        res.status(201).json(newTeam)
      } else {
        throw new Error(`Failed to create a new team ${team.toString()}`)
      }
    })
    .catch(({message}) => {
      res.status(500).json({
        message,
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

  // On garde l'id et on copie ce qui avait avant plus le nouveau contenu, le nouveau contenu écrase les valeurs anciennes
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

  // Attention idéalement vérifier ici req.body possède les propriétés attendues en déhors de name et country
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

#### `exercices/corrections/5.3/data/teams.json`

```json
[
  {
    "id": 1,
    "name": "PSG",
    "country": "France"
  },
  {
    "id": 2,
    "name": "PSG",
    "country": "France"
  },
  {
    "id": 3,
    "name": "PSG",
    "country": "France"
  },
  {
    "id": 4,
    "name": "PSG",
    "country": "France"
  },
  {
    "id": 5,
    "name": "PSG",
    "country": "France"
  },
  {
    "id": 6,
    "name": "PSG",
    "country": "France"
  },
  {
    "id": 7,
    "name": "PSG",
    "country": "France"
  },
  {
    "name": "PSG",
    "country": "France",
    "id": 8
  }
]
```

#### `exercices/corrections/5.3/index.js`

```javascript
import app from './app.js'
process.loadEnvFile()
const PORT = process.env.PORT || 5300
app.listen(PORT, () => {
  console.info(`API on http://localhost:${PORT}`)
})
```

#### `exercices/corrections/5.3/middlewares/team-middleware.js`

```javascript
export const validateTeamMiddleware = (req, res, next) => {
    // Attention ici au niveau sécurité c'est light, il faudrait renforcer avec un control plus strict sur les données reçues
  const { name, country } = req.body;
  if (req.method === "POST" && !req.body) {
    return res.status(400).json({
      message: "ID is required",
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

  // Nettoyage pour supprimer les espaces
  req.body.name = name.trim();
  req.body.country = country.trim();
  req.team = {...req.team, name, country }

  next();
};

// Middleware pour vérifier que l'id est un entier
export const checkIdMiddleware = (req, res, next) => {
  const id = req.params.id;
  req.team = {...req.team, id }
  if (!/\d+/.test(id)) {
    res.status(400).send({ success: false, message: `${id} must be a number` });
  }
  next();
}
```

#### `exercices/corrections/5.3/models/index-model.js`

```javascript
process.loadEnvFile();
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

#### `exercices/corrections/5.3/models/teams-model.js`

```javascript
import { dirname, resolve } from "node:path";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const filename = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "data",
  "teams.json",
);

export async function findAll() {
  return readFile(filename)
    .then((content) => JSON.parse(content))
    .catch(() => []); // une promesse qui retourne un tableau vide
}

export async function findOne(id) {
  return readFile(filename)
    .then((content) => JSON.parse(content))
    .then((teams) => {
      return teams.find((t) => parseInt(t.id, 10) === parseInt(id, 10));
    })
    .catch(() => null) // idem que return null;
}

export async function save(team) {
  if (!team) {
    return null;
  }
  let teams = [];
  try {
    teams = await readFile(filename).then((content) =>
      JSON.parse(content.toString()),
    );
  } catch (error) {
    return null;
  }
  team.id = teams.length + 1;
  teams.push(team);
  return writeFile(filename, JSON.stringify(teams, null, 2))
    .then(() => team) // () => team idem que function(team) { return team }
    .catch(() => null);
}

export async function update(id, newData) {
  try {
    const content = await readFile(filename);
    let teams = JSON.parse(content.toString());

    const index = teams.findIndex(
      (t) => parseInt(t.id, 10) === parseInt(id, 10),
    );
    if (index === -1) {
      throw new Error("Team not found");
    }

    teams[index] = { ...teams[index], ...newData, id: teams[index].id };
    await writeFile(filename, JSON.stringify(teams, null, 2));

    return { team: teams[index] };
  } catch (error) {
    return error;
  }
}

```

#### `exercices/corrections/5.3/package.json`

```json
{
  "name": "5.3",
  "version": "1.0.0",
  "description": "Champions league API",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "test": "vitest",
    "start": "node index.js",
    "dev": "node --watch index.js",
    "add:team": "curl -w \"\\n\" -X POST http://localhost:5300/teams -H \"Content-Type: application/json\" -d \"{\\\"name\\\":\\\"PSG\\\",\\\"country\\\":\\\"France\\\"}\"",
    "find:one": "curl -w \"\\n\" http://localhost:5300/teams/3",
    "find:all": "curl -i http://localhost:5300/teams",
    "update:one": "curl -i -X PUT http://localhost:5300/teams/3 -H \"Content-Type: application/json\" -d \"{\\\"name\\\":\\\"Paris Saint Germain\\\",\\\"country\\\":\\\"France\\\"}\""
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "express": "^5.3.0"
  },
  "devDependencies": {
    "cypress": "^16.5.0",
    "supertest": "^7.3.2",
    "vitest": "^5.1.2"
  }
}
```

#### `exercices/corrections/5.3/routes/games.js`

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

#### `exercices/corrections/5.3/routes/index.js`

```javascript
import express from 'express'
import { getDocumentation } from '../controllers/index-controller.js'
const indexRouter = express.Router()
indexRouter.get('/', getDocumentation)
export default indexRouter
```

#### `exercices/corrections/5.3/routes/teams.js`

```javascript
import express from "express";

import { checkIdMiddleware, validateTeamMiddleware } from "../middlewares/team-middleware.js";
import { findAll, findOne, save } from "../controllers/teams-controller.js";
const teamsRouter = express.Router();

teamsRouter.get("/", findAll);
teamsRouter.get("/:id", checkIdMiddleware, findOne);
teamsRouter.post("/", validateTeamMiddleware, save);
export default teamsRouter;

```

#### `exercices/corrections/5.3/tests/app.test.js`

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