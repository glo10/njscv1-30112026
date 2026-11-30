/**
 * fetch() principalement utiliser pour les appels réseaux (récupérer des infos depuis une API (json ou texte ou html, etc.))
 */

console.log("Début");
fetch("https://jsonplaceholder.typicode.com/users")
  // On récupère dans le body un flux qui n'est pas exploitable immédiatement, il faut utiliser .json() pour recup le contenu et le transformer en JSON ou .text()
  // pour html et markdown, etc. (tout ce qui texte brute ou avec des balises)
  // attention le résultat est une promesse
  .then(function (res) {
    console.log("res", res);
    if (res.status === 200) {
      // égalité stricte valeur et type 200 === '200' false tandis que 200 == '200' : true
      return res.json();
    }
  })
  .then(function (users) {
    users.forEach(function (user) {
      console.log("Current user", user.name);
    });
  })
  .catch(function ({ message }) {
    console.error("Erreur fetch API externe", message);
  });

for (let i = 0; i < 1000; i++) {
  console.log("index", i);
}
console.log("Fin");
