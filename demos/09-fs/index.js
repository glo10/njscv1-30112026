import { readFile, writeFile } from "node:fs";

const user = {
  firstname: "T",
  lastname: "S",
};

/**
 * writeFile et readFile étant asynchrone, l'ordre n'est pas garantit dans cet exemple
 * La lecture peut s'effectuer avant l'écriture et donc si le fichier n'existe pas, tomber sur une erreur
 * Attention user.txt va être créer dans le dossier ou vous avez exécuter votre commande node
 * attention la donnée à écrire toujours un string, si un objet, il faut d'abord le sérialiser (transformer en string via JSON.stringify())
 */
// Asynchrone avec une callback function
writeFile("user.txt", JSON.stringify(user, false, 4), function (error) {
  if (error) console.error("Erreur écriture", error);
  else console.log("écriture OK");
});

// Asynchrone avec une callback function
readFile("user.txt", function (err, data) {
  // data est un Buffer (hexadecimal) pour l'avoir en clair data.toString()
  if (!err) {
    console.log(
      "données stockées en texte",
      data.toString(), // transformation en string
      "transformé en objet pour la manipulation JS",
      JSON.parse(data), // transforme le string en objet (desérialisation)
    );
  } else {
    console.log("Erreur lecture", err);
  }
});
