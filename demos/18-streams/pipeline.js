import { get } from "node:https";
import { createWriteStream, unlink } from "node:fs";
import { pipeline } from "node:stream/promises";
/**
 * pipeline() similaire à pipe() sauf qu'il gère automatiquement les erreurs à notre place
 */
const url =
  "https://raw.githubusercontent.com/dr5hn/countries-states-cities-database/refs/heads/master/json/countries%2Bstates%2Bcities.json";
console.time("start");
get(url, function (res) {
  const localJsonFilename = createWriteStream("countries.json");
  pipeline(res, localJsonFilename)
    .then(function (result) {
      console.log("result", result);
      console.timeEnd("start");
    })
    .catch(function (error) {
      switch (error.code) {
        case "ERR_STREAM_PREMATURE_CLOSE":
          console.log(
            "Fermeture prématurée, le client coupe la connexion avant la fin du transfert",
          );
          break;
        case "ERR_INVALID_ARG_TYPE":
          console.log("un des paramètres n'est pas un flux valide");
          break;
        case "ECONNRESET":
          console.log("connexion réseau intrommpue");
          break;
        case "EACCES":
          console.log("Permission refusée");
          break;
        case "ENOENT":
          console.log("Fichier introuvable");
          break;
        case "ERR_STREAM_WRITE_AFTER_END":
          console.log("Tentative d'écriture après la fermeture du flux");
        case "ERR_STREAM_PREMATURE_CLOSE":
        default:
          console.error("Autres", error);
          break;
      }
    });
});
