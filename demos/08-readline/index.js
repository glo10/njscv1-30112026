/**
 * Permettre de poser des questions via le terminal
 *  et recup réponse pour des traitements par exemple création fichier, dossiers, etc.
 */
/**
 * Par défault, la plupart des fonctions sont asynchrones avec une implémentation en callback
 * /promises permet d'importer les versions sous forme de promesse
 */ 
import { createInterface } from "node:readline/promises";
const app = createInterface(process.stdin, process.stdout);
const r1 = await app.question("Q1 ? "); // await = mettre en pause en attedant le résultat mais ça reste asynchrone
const r2 = await app.question("Q2 ? ");

console.log("les réponses", r1, r2);
app.close();
