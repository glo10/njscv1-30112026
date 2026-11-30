/**
 * Déclaration de la promesse
 */
const p1 = new Promise((resolve, reject) =>  {
  let random = Math.floor(Math.random() * 1000); // nombre aléatoire entre 0 et 1000
  console.log("random", random);
  if (random < 500) {
    resolve({
      success: true,
      status: 200,
      message: "Nombre < 500",
      someNumbers: [random - 1, random - 2, random - 3],
    });
  } else {
    reject({
      success: false,
      status: 500,
      message: "Nombre > 500",
      someNumbers: [random - 1, random - 2, random - 3],
    });
  }
});
console.log("p1", p1);

const p2 = p1
  .then(function (resultResolve) {
    console.log("Résultat", resultResolve);
    // Décomposition du résultat pour garde uniquement le message
    /**
     * Ancienne façon (avant 2015)
     * const message = resultResolve.message
     */
    // avec ES6 (depuis 2015), decomposition sur un objet
    const { message, success, status } = resultResolve;
    console.log("message", message, "success", success, "status", status);
    // Décomposition avec un tableau
    const [nb1, nb2, nb3] = resultResolve.someNumbers;
    console.log("numbers", nb1, nb2, nb3);
    const [number1, ...others] = resultResolve.someNumbers; // 1er nombre puis un tableau des autres nombres
    console.log("Decompo + spread operator", number1, others);
    return message; // un string
  })
  .catch(function (rejectResult) {
    return rejectResult; // objet
  });

console.log("p2", p2);
// pour exploiter le résultat du p2 (promesse p1 avec return => une nouvelle promesse qu'on a nommé p2), il faut .then()
p2.then(function (result) {
  console.log("Résultat P2 peu importe le scénario", result);
  if(typeof result === 'object' && !result.success) { // en cas d'erreur (résultat p1 qui retourne l'objet avec success à false)
    throw new Error('Message personnalisé depuis le then de p2 dans le cas d\'une erreur')
    /**
     * Ou alternative longue
     let { message } = result
     message = 'Message personnalisé'
     return message
     * 
     */
  }
})
  .catch(function (error) {
    console.error("Erreur avec message personnalisé ", error.message);
  })
