/**
 * Dans JS, tout est objet
 *  Pour accéder au méthode ou propriété d'un objet, on utilise la notation pointée (.)
 * this = contexte d'exécution (pour simplifier l'objet en cours d'exec = utilisé actuellement)
 */

const winnerLeagueChampions = null // absence de valeur volontaire
const winnerLigue1 = undefined // absence de valeur involontaire
const alice = {
    firstname: '',
    lastname: '',
    birthday: new Date('2000-01-01'),
    isAdmin : false
}

const john = {
    firstname: '',
    lastname: '',
    birthday: new Date('1970-01-01'),
    isAdmin : true
}

const carl = {
    firstname: '',
    lastname: '',
    birthday: new Date('1989-01-01'),
    isAdmin : true
}

function introduceYourself(firstname = '', lastname = '') {
    if(this !== globalThis) {
        this.firstname = firstname
        this.lastname = lastname
        /**
         * Concaténation (mettre les infos bout à bout) JS 
         * soit avec l'opérateur + (ancienne façon de faire )
         * ou soit avec `` (ALT GR + 7 (au niveau des touches f1 etc)) et ${} (nouvelle syntaxe)
         */ 
        console.log(`je suis ${this.firstname} ${this.lastname}, suis-je Admin ? ${this.isAdmin}`)
    } else {
        console.log('Contexte globale', this)
    }
}

introduceYourself() // this ici dans le front vaudra window = objet parent qui représente une fenêtre du navigateur
introduceYourself.call(alice, 'Alice', 'Bob') // exec immédiate
introduceYourself.apply(john, ['John', 'Doe']) // exec immédiate

const nextUser = introduceYourself.bind(carl, 'Carl', 'Davidson') // exec prochaine appel (pas immédiate)
nextUser()