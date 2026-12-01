import { readFile as readFilePromise } from 'node:fs/promises' // asynchrone via une promesse avec .then() et .catch()
import { readFileSync, writeFileSync } from 'node:fs' // pour certaines fonctions, il y a la version synchrone avec le suffixe Sync
import { readFile as readFileCallback} from 'node:fs' // asynchrone via une callback

const txt1 = readFileSync('demo.txt') // bloquant
readFileCallback('demo.txt', function(err, data) {
    // Traitement à l'intérieur
}) 

readFilePromise('demo.txt')
.then(function(data) {
    // Traitement à l'intérieur
}).catch(function(error) {
    console.error('Error lecture promise', error.message)
})
// Avec les promesses, si on doit stocker l'info dans une variable il faut await
try {
    const txt2 =  await readFilePromise('demo.txt')
} catch(error) {

}

const txt3 =  await readFilePromise('demo.txt').then(function(){}).catch(function(error) {})

const r1 = readFilePromise('demo1.txt')
const r2 = readFilePromise('demo2.txt')
const r3 = readFilePromise('demo3.txt')
Promise.all([r1, r2, r3])
// on rentre dans le then uniquement si tout est ok (les 3 retournent un résultat positif)
.then(function(results) { // results est un tableau qui contient les résultats du tableau des promesses dans l'ordre défini
    const [content1, content2, content3] = results
    const allContent = ` ${content1} ${content2} ${content3} `
    console.log('allContent', allContent)
}).catch(function(error) {
    console.error('Au moins 1 des promesses a échoué', error.message)
})