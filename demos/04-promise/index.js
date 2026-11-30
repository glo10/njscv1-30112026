/**
 * Déclaration de la promesse
 */
const p1 = new Promise(function (resolve, reject) {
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
  .then(function (data) {
    console.log("Résultat", data);
    // Décomposition du résultat pour garde uniquement le message
    /**
     * Ancienne façon (avant 2015)
     * const message = data.message
     */
    // avec ES6 (depuis 2015), decomposition sur un objet
    const { message, success, status } = data;
    console.log("message", message, "success", success, "status", status);
    // Décomposition avec un tableau
    const [nb1, nb2, nb3] = data.someNumbers;
    console.log("numbers", nb1, nb2, nb3);
    const [number1, ...others] = data.someNumbers; // 1er nombre puis un tableau des autres nombres
    console.log("Decompo + spread operator", number1, others);
    return message;
  })
  .catch(function (error) {
    console.error("Erreur ", error);
    return error;
  });

// pour exploiter le résultat du p2 (promesse p1 avec return => une nouvelle promesse qu'on a nommé p2), il faut then et catch
p2.then(function (toto) {
  console.log("Résultat P2 en cas de succès", toto);
})
  .catch(function (error) {
    console.error("Erreur ", error);
    return { customError: "Erreur personnalisé" };
  })
  .then(function (momo) {
    console.log(
      "Ici attention ici momo peut être undefined selon le scénario(résultat du nombre aléatoire)",
      momo,
    );
  });
console.log("Promise p2 : p2", p2);
