/**
 * Idéalement on déclare les variables avec le mot-clé let ou const
 * JS => typage dynamique à l'exec
 * JS langage faiblement typé
 * On peut faire ce qui suit sans problème
 */

let firstname = 'John' // avec let on peut reaffacter une nouvelle valeur
firstname = true
firstname = { name : 'John'}
firstname = 1000 

console.log('firstname', firstname)

// Avec const on ne peut pas reaffecter une nouvelle valeur sauf si initialement il s'agit d'un objet
const lastname = 'Doe'
try {
    lastname = 'Marie' // erreur pas possible
} catch(error) {
    console.log('Capture de l\'erreur reaffectation valeur avec const', error.message)
}
console.log('lastname', lastname)
const user = {
    lastname: 'Nathalie'
}

user.lastname = 'Fabien'
console.log('user', user)

// var à bannir, utiliser à la plave let et const

