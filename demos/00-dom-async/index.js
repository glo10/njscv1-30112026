/**
 * Rappels sur le DOM (Document Object Model = répresentation de l'arbre HTML sous forme d'objet js)
 * On va greffer un événement click sur le bouton
 * Le code va s'exécuter lorsque l'événement aura lieu (exécution dans le futur = traitement asynchrone)
 * Synchrone != d'asynchrone
 * synchrone = exécution immédiate, il faut que la fonctionnalité se termine avant l'exécution de la ligne suivante
*/
window.alert('Message alerte 1')
console.log('Message log 2')
const btn = document.querySelector("button");
if (btn) {
    // Callback peut être anonyme, c'est le cas ici
  btn.addEventListener("click", function() {
    console.log('Message log 3, click')
  });

  // ou avec la fonction nommée
  // btn.addEventListener('click', clickCallback)
}

// callback nommée peut être utilisé sur d'autres éléments qui ont le même comportement
function clickCallback() {
    console.log('click')
}
console.log('Message log 4')