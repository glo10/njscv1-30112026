import { readFileSync } from "node:fs";
import { createServer } from "node:https";
// La récupération de vos certificats SSL
const options = {
    key: readFileSync('config/server-3.4.pem'),
    cert: readFileSync('config/server-3.2.crt')
}
export const app = createServer(options, function (req, res) {
  const { method, url } = req;
  const myHeaders = { "content-type": "text/html" };
  if (method === "GET" && url === "/") {
    res.writeHead(200, myHeaders);
    res.write("<h1>Bienvenue</h1>");
    res.write("<p>A toi jeune ....</p>");
    res.end(); // retourner la réponse au client
  } else if (method === "POST" && url === "/submit") {
    let body = ''
    req.on('end', function() {
      console.log("à l'intérieur ", body)
      const user = JSON.parse(body)
      console.log('user', user)
    })
    // data événement prédefinie permettant d'écouter l'envoi des données et donc de les stocker dans une variable via le code suivant
    req.on('data', function(chunk) {
      body += chunk.toString()
    })
    console.log('body en dehors de req.on("end")', body) // body vaut toujours une chaine vide
  } else {
    res.writeHead(404, myHeaders);
    res.end("Aurevoir !");
  }
});
