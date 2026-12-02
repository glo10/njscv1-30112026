# Correction exercice 5.1 : express

## Lancement

1. Copiez/collez/renommez .env.example en .env

2. Démarrez l'application
```
npm install
npm run dev
```

---

## Fichiers sources

<!-- AUTO-GENERATED -->

### exercices/corrections/5.2/

#### `exercices/corrections/5.2/app.js`

```javascript
const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);
app.use('/users', usersRouter);

app.use(function(req, res, next) {
  next(createError(404));
});

app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;

```

#### `exercices/corrections/5.2/controllers/users-controller.js`

```javascript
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

```

#### `exercices/corrections/5.2/middlewares/users-middleware.js`

```javascript
const checkLoginMiddleware = (req, res, next) => {
    const { login } = req.params
    if(login && login.length > 3) {
        // on crée une nouvelle propriété login dans l'objet req dispos pour les prochains middlewares
        req.login = req.params.login
        next()
    } else {
        next(new Error('login doit avoir au moins 4 caractères'))
    }
}

module.exports = {
    checkLoginMiddleware
}
```

#### `exercices/corrections/5.2/models/user-model.js`

```javascript
async function findAll() {
  return fetch("https://api.github.com/users").then((res) => res.json());
}

async function findOne(login) {
  return fetch(`https://api.github.com/users/${login}`).then((data) =>
    data.json(),
  );
}

module.exports = {
  findAll,
  findOne,
};

```

#### `exercices/corrections/5.2/package.json`

```json
{
  "name": "5.2",
  "version": "0.0.0",
  "private": true,
  "scripts": {
    "dev": "SET DEBUG=5.2:* & npm start",
    "dev:port": "SET DEBUG=5.2:* & SET PORT=5200 & npm start",
    "dev:env": "node --env-file=.env --watch ./bin/www",
    "start": "node --watch ./bin/www"
  },
  "dependencies": {
    "cookie-parser": "~1.4.7",
    "debug": "~4.4.3",
    "ejs": "^7.0.2",
    "express": "^5.3.0",
    "http-errors": "~2.0.1",
    "morgan": "^1.12.1"
  }
}

```

#### `exercices/corrections/5.2/public/stylesheets/style.css`

```css
body {
  padding: 50px;
  font: 14px "Lucida Grande", Helvetica, Arial, sans-serif;
}

a {
  color: #00B7FF;
  padding-top: 1rem;
  text-align: center;
}

main {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: .5rem;
}

main section {
  display: flex;
  flex-direction: column;
  border : 1px solid #ccc;
  padding: .5rem;
}

main section h2 {
  text-align: center;
}

img {
  width: 100%;
}
```

#### `exercices/corrections/5.2/routes/index.js`

```javascript
var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Exercice 5.2 : refactoring MVC et middlewares' });
});

module.exports = router;

```

#### `exercices/corrections/5.2/routes/users.js`

```javascript
const express = require("express");
const { findAll, findOne } = require("../controllers/users-controller");
const { checkLoginMiddleware } = require("../middlewares/users-middleware");
const router = express.Router();

router.get("/", findAll);
router.get("/:login", checkLoginMiddleware,  findOne);

module.exports = router;

```

<!-- END AUTO-GENERATED -->