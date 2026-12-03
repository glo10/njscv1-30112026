# Correction exercise 7.2 : tests d'intégrations des routes de l'API avec supertest et vitest

## Comment tester sans collision entre l'environnement dev et de test ?

- Pour éviter les collisions entre les différents environnements, pour les tests, nous pouvons installer le module `mongodb-memory-server` qui charge la base de données en mémoire, c'est plus rapide pour les tests et cela permet d'isoler et de supprimer facilement la base de données à la fin de la suite de tests.

- Une autre solution alternative est d'avoir un autre fichier pour les variables d'environnement par exemple  ***.env.test*** à charger ou à remplacer à la place de *.env*. Ce fichier contient les informations de connexion à une autre base de données spécialement utilisée pour les tests. Il faut penser également à le nettoyer (remettre à son état initial) à la fin des tests et de remettre le *.env* dédié à l'environnement de dev.
Cette solution n'est pas optimale car les tests prendront beaucoup de temps pour s'exécuter.

- **Une dernière alternative, la meilleure est de simuler les intéractions avec la base de données en utilisant les mocks, spy, stub cf. docs ci-dessous**

 - [Article sur les doublures avec node:test](https://blog.lsantos.dev/en/using-mocks-with-the-node-test-runner/)
 - [Tuto de Grafikart](https://grafikart.fr/tutoriels/sinon-mock-stubs-655)
 - [Guide de Vitest](https://vitest.dev/guide/mocking)
 - [Article Steve Kinney sur les tests doublés](https://stevekinney.com/courses/testing/mocks)

---

## Lancement des tests

```bash
npm install
npm run test
```

## Fichiers sources

<!-- AUTO-GENERATED -->

### exercices/corrections/7.2

#### `exercices/corrections/7.2/package.json`

```json
{
  "name": "7.2",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "test": "vitest"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "devDependencies": {
    "mongodb-memory-server": "^11.4.0",
    "mongoose": "^9.13.2",
    "supertest": "^7.3.2",
    "vitest": "^5.1.2"
  }
}

```

#### `exercices/corrections/7.2/tests/team-mock-mongodb.test.js`

```javascript
import { describe, it, expect, beforeEach, vi } from "vitest";
import request from "supertest";
import app from "../../6.1/app.js";
import { teamRepository } from "../../6.1/repositories/index.js";

// mise en place de la doublure de notre classe qui assure la liaison à la base de données
vi.mock("../../6.1/repositories/index.js", () => ({
  teamRepository: {
    findAll: vi.fn(),
    findOne: vi.fn(),
    updateOne: vi.fn(),
    save: vi.fn(),
  },
}));

describe("Testing routes /teams (mocked)", () => {
  beforeEach(() => {
    // nettoyage pour virer tous les doublures avant chaque nouveau test, évite les collisions entre les tests
    vi.clearAllMocks();
  });

  it("GET /teams should got a collection of teams as JSON content with status 200 ", async () => {
    const fakeTeams = [
      {
        _id: "65f1a2b3c4d5e6f7a8b9c0d1",
        id: 1,
        name: "PSG",
        country: "France",
        __v: 0,
      },
    ];
    teamRepository.findAll.mockResolvedValue(fakeTeams);

    const res = await request(app).get("/teams");
    // Ici comme il s'agit d'une simulation, on peut tolérer plusieurs assertions
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toMatch(/json/);
    expect(Array.isArray(res.body)).toBe(true);
    expect(teamRepository.findAll).toHaveBeenCalledTimes(1);
  });

  it("GET /teams/ko should return status 400 because id is invalid", async () => {
    const res = await request(app).get("/teams/ko");
    expect(res.status).toBe(400);
  });

  it("POST /teams should create a new team and return status 201", async () => {
    const lyon = {
      _id: "65f1a2b3c4d5e6f7a8b9c0d2",
      id: 2,
      name: "Lyon",
      country: "France",
      __v: 0,
    };
    teamRepository.save.mockResolvedValue(lyon);

    const res = await request(app)
      .post("/teams")
      .set("Accept", "application/json")
      .send({ name: "Lyon", country: "France" });

    expect(res.status).toBe(201);
    expect(Object.keys(res.body)).toEqual([
      "_id",
      "id",
      "name",
      "country",
      "__v",
    ]);
  });

  it("POST /teams should have MongoDB error (code 11000) duplicate id", async () => {
    const duplicateError = new Error("Duplicate key");
    duplicateError.code = 11000;
    teamRepository.save.mockRejectedValue(duplicateError);

    const res = await request(app)
      .post("/teams")
      .send({ id: 1, name: "Marseille", country: "France" });

    expect(res.body.success).toBeFalsy();
  });

  it("POST /teams should have MongoDB error (code 11000) duplicate name", async () => {
    const duplicateError = new Error("Duplicate key");
    duplicateError.code = 11000;
    teamRepository.save.mockRejectedValue(duplicateError);

    const res = await request(app)
      .post("/teams")
      .send({ id: 3, name: "PSG", country: "France" });

    expect(res.body.success).toBeFalsy();
  });
});

```

#### `exercices/corrections/7.2/tests/team-mongodb-memory-db.test.js`

```javascript
import { describe, it, expect, beforeEach, beforeAll, afterAll } from "vitest";
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../../6.1/app.js";
import { connect } from "../../6.1/models/connect.js";
import { randomName, randomId } from "../utils.js";

let conn;
// ici démarre une vrai base de données MongoDB en mémoire
describe("Testing routes /teams (mongodb-memory-server)", () => {
  let mongoServer;
  // Arrange : initialisation de la base de données en mémoire avant de lancer les tests
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    conn = await connect(mongoServer.getUri());
    conn = await connect(mongoServer.getUri());
  }, 30000); // timeout de 30secondes à augmenter si nécessaire

  beforeEach(async () => {
    const db = conn.db;
    if (!db) {
      throw new Error(
        `Connexion MongoDB KO : (readyState: ${conn.readyState})`,
      );
    }
    await db.collection("teams").deleteMany({});
    await db.collection("teams").insertMany([
      { id: 1, name: "psg", country: "France" },
      { id: 2, name: "arsenal", country: "UK" },
    ]);
  });

  // deconnexion après la fin des tests
  afterAll(async () => {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  describe("Testing GET /teams", () => {
    it("Should have status 200 when GET /teams", async () => {
      await request(app).get("/teams").expect(200);
    });

    it("Should have JSON content when GET /teams", async () => {
      await request(app).get("/teams").expect("Content-Type", /json/);
    });

    it("Should have an array as response", async () => {
      const res = await request(app).get("/teams");
      expect(Array.isArray(res.body)).toBeTruthy();
    });

    it("Should have contains 2 teams when GET /teams", async () => {
      const { body } = await request(app).get("/teams");
      expect(body).toHaveLength(2);
    });
  });

  describe("Testing GET /teams/:id", () => {
    it("Should have status equals to 400 when id is not a number from GET /teams/ko", async () => {
      await request(app).get("/teams/ko").expect(400);
    });

    it("Should have a team with _id, id, name, country attributs from body when GET /teams/1", async () => {
      const { body } = await request(app).get("/teams/1");
      expect(Object.keys(body)).toEqual([
        "_id",
        "id",
        "name",
        "country"
      ]);
    });
  });

  describe("Testing POST /teams", () => {
    it("Should have status 201 when POST /teams", async () => {
      const name = randomName(5);
      await request(app)
        .post("/teams")
        .send({ name, country: "France" })
        .expect(201);
    });

    it("Should have an new team object with _id when POST /teams", async () => {
      const { body } = await request(app)
        .post("/teams")
        .send({ name: randomName(4), country: "UK" });
      expect(body._id).toBeDefined();
    });

    it("Should have a valid 24-hex _id when POST /teams", async () => {
      const name = randomName();
      const { body } = await request(app)
        .post("/teams")
        .send({ id: randomId(), name, country: "Italy" });
      expect(body._id).toMatch(/^[0-9a-fA-F]{24}$/);
    });

    describe("Testing POST /teams duplicate id or name", () => {
      it("Should have an error duplicate id when insert twice the same id from POST /teams", async () => {
        await request(app)
          .post("/teams")
          .send({ name: randomName(), country: "Spain" });
        const { body } = await request(app)
          .post("/teams")
          .send({ name: randomName(), country: "France" });
        expect(body.success).toBeFalsy();
      });

      it("Should have an error duplicate name when insert twice the same name from POST /teams", async () => {
        const name = randomName();
        await request(app)
          .post("/teams")
          .send({ name, country: "France" });
        const { body } = await request(app)
          .post("/teams")
          .send({ name, country: "France" });
        expect(body.success).toBeFalsy();
      });
    });
  });
});

```

#### `exercices/corrections/7.2/utils.js`

```javascript
export const randomName = (max = 10) => {
  let name = "";
  for (let i = 0; i < max; i++) {
    const random = Math.floor(Math.random() * 25);
    name += String.fromCharCode(97 + random);
  }
  return name;
};
export const randomId = () => {
  return Math.floor(Math.random() * 1000) + 5; // s'assurer que l'id sera >5 pour éviter conflit avec les data provider de départ
};

```

#### `exercices/corrections/7.2/vitest.config.js`

```javascript
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    dedupe: ["mongoose"],
  },
  test: {
    globals: false,
    hookTimeout: 25000,
    testTimeout: 15000,
    server: {
      deps: {
        inline: ["mongoose"],
      },
    },
    coverage: {
      reporter: ["html"],
      reportsDirectory: "./tests/coverage",
    },
    exclude: ["node_modules"],
  },
});
```

<!-- END AUTO-GENERATED -->
