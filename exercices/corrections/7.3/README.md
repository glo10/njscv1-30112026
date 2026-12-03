# Correction exercice 7.3 : test end to end

## Lancement

```bash
npm install
npm run app:5.2 # pour lancer l'application de l'exercice 5.2 avant de lancer les tests
npm run e2e
```

## Fichiers sources

<!-- AUTO-GENERATED -->

### exercices/corrections/7.3

#### `exercices/corrections/7.3/cypress.config.js`

```javascript
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {},
    baseUrl: "http://localhost:5200", // Change PORT
    specPattern: "cypress/**/*.cy.{js,mjs,jsx,ts,tsx}",
    supportFile: false,
  },
});
```

#### `exercices/corrections/7.3/cypress/e2e/app/5.2.cy.js`

```javascript
describe("Testing Homepage", () => {
  beforeEach(() => {
    cy.visit("/"); // Arrange
  });

  it("Should have h1 equals exercice 5.2", () => {
    // Act et Assert
    cy.get("h1").should("contain.text", "Exercice 5.2");
  });

  it("Should click to /users and follow the link", () => {
    cy.get('a[href="/users"]').click();
    cy.get("h1").should("contain.text", "Liste utilisateurs");
  });

  it("Should have 30 h2", () => {
    cy.get('a[href="/users"]').click();
    cy.get("h2").should("have.length", 30);
  });

  it("Should have 30 images", () => {
    cy.get('a[href="/users"]').click();
    cy.get("img").should("have.length", 30);
  });
});

```

#### `exercices/corrections/7.3/package.json`

```json
{
  "name": "7.3",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "app:5.2": "node ../5.2/./bin/www",
    "e2e": "cypress open"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module",
  "devDependencies": {
    "cypress": "^16.5.0"
  }
}

```

<!-- END AUTO-GENERATED -->