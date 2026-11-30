// préfixer avec node: n'est pas obligatoire mais reco pour la distinction entre les paquets propres à Node et les paquets ext
import { createServer } from "node:http";

/**
 * Serveur Web = gestion des requêtes et réponses
 *  Objet Request pour gérer les requêtes
 *  Objet Response pour gérer les réponses
 * 1 requête donne lieu à une réponse du serveur
 * La requête :
 *  Headers : (meta données pour le client pour qu'il puisse comprendre la réponse)
 *  Méthode HTTP : GET (par défaut), POST, PUT, DELETE, OPTIONS
 *  Peut avoir un body dans le cas où on envoit des ressources au serveur (exemple un formulaire contact, connexion, etc.)
 * La réponse :
 *  Headers (meta données pour le client pour qu'il puisse comprendre la réponse)
 *  Body : corps de la réponse (ex: HTML, CSS, image, JSON, PDF...)
 */


export const app = createServer(function (req, res) {
  console.log("req", req);
  const { method, url } = req;
  const myHeaders = { "content-type": "text/html" };
  if (method === "GET" && url === "/") {
    res.writeHead(200, myHeaders);
    res.write("<h1>Bienvenue</h1>");
    res.write("<p>A toi jeune ....</p>");
    res.end(); // retourner la réponse au client
  } else {
    res.writeHead(404, myHeaders);
    res.end("Aurevoir !");
  }
})