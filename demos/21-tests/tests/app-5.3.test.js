import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../../exercices/corrections/5.3/app.js";
/**
 * Logique des tests
 * AAA : Arrange Act Assert
 *  1 Arrange: préparer le terrain (importer tout ce qui est nécessaire pour réaliser les tests)
 *  2 Act : appeler la fonction à tester
 *  3 Assert : vérifier que le résultat ou comportement correspond à ce qui est attendu
 *  1 test = 1 assertion
 *
 * Fonctions vitest
 *  describe() regrouper les tests par thématique
 *  it() : sert à écrire et isoler le test
 *  expect() : permet de faire l'assertion (comparé résultat obtenu au résultat final)
 */
describe("Testing app 5.3", () => {
  // function() {}

  describe("Testing GET /teams", () => {
    it("Should have status 200", () => {
      return request(app).get("/teams").expect(200);
    });

    it("Should have application/json headers", () => {
      return request(app) // Arrange
        .get("/teams") // ACT
        .set("Accept", "application/json")
        .expect("Content-Type", /json/); //expect
    });

    it("Should have an array (users collection)", () => {
      return request(app)
        .get("/teams")
        .set("Accept", "application/json")
        .then((response) => {
          console.log("response", response);
          expect(Array.isArray(response.body)).toBe(true);
        });
    });
  });

  describe("Testing GET /teams/:id", () => {
    it("Should have status 200", () => {});
    it.only('Should have { name: "PSG", country: "France"}', () => {
      return request(app)
        .post("/teams")
        .set("Accept", "application/json")
        .send({name: 'PSG', country: 'France'})
        .then(function (res) {
            console.info('res', res.body)
          expect(res.body.id).toBeDefined();
        });
    });
  });

  describe.skip("Testing POST /teams", () => {
    it("Should have status 201", () => {});
  });
});
