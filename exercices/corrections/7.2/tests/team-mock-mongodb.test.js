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
