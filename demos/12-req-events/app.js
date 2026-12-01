import { createServer } from "node:http";

/**
 * Pour tester la requête POST depuis un terminal :
 *  curl -X POST -d '{"email": "hello@", "password": "123456"}' http://localhost:3100/submit
 */
export const app = createServer(function (req, res) {
  const { method, url } = req;
  const myHeaders = { "content-type": "text/html" };
  if (method === "POST" && url === "/submit") {
    let body = "";
    req.on("end", function () {
      // end événement predéfinie qui signale la fermeture de la requête cliente (le navigateur a fini d'envoyer sa requête)
      console.log("à l'intérieur ", body);
      res.end("Merci, bien recu");
    });
    // data événement predéfinie permettant d'écouter l'envoi des données et donc de les stocker dans une variable via le code suivant
    req.on("data", function (chunk) {
      body += chunk.toString();
    });
    // body vaut toujours une chaine vide en dehors de l'écoute des événements data et end
    console.log('body en dehors de req.on("end") vaut chaîne vide', body);
  } else {
    res.writeHead(404, myHeaders);
    res.end("On accepte que du POST sur /submit !");
  }
});
