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
