# Correction exercice 3.1 : lecture/écriture

## Lancement du projet


```javascript
npm run start
```

#### Transformation callback/promise vis-versa

- [cf. la demo à venir avec callbackify]()
- [cf. la demo à venir avec promisify]()

---

## Fichiers sources

<!-- AUTO-GENERATED -->

### exercices/corrections/3.1

#### `exercices/corrections/3.1/data.mjs`

```javascript
export const HTML = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lecture/écriture avec Node</title>
</head>
<body>
  <h1>Module fs</h1>
</body>
</html>
`;
```

#### `exercices/corrections/3.1/index.html`

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lecture/écriture avec Node</title>
</head>
<body>
  <h1>Module fs</h1>
</body>
</html>
```

#### `exercices/corrections/3.1/index.mjs`

```javascript
import { readFile } from "node:fs";
import { writeFile } from "node:fs/promises";
import { HTML } from "./data.mjs";

await writeFile("index.html", HTML)
  .then(() => console.log("écriture OK"))
  .catch((err) => console.error("Can't write index.html", err));

readFile("index.html", { encoding: "utf-8" }, (err, data) => {
  if (!err) console.info("index.html", data);
  else console.error("can't read index.html", err);
});

```

#### `exercices/corrections/3.1/package.json`

```json
{
  "name": "3.1",
  "version": "1.0.0",
  "description": "Exercise 3.1 read and write file",
  "main": "index.mjs",
  "scripts": {
    "dev": "node --watch index.mjs"
  },
  "keywords": [],
  "author": "",
  "license": "ISC"
}

```

<!-- END AUTO-GENERATED -->