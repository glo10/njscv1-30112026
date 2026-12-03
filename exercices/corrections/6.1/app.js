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
