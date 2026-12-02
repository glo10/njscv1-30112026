import { get } from 'node:https'
import { createWriteStream, unlink } from 'node:fs'
/**
 * Contrat écrire lot par lot en local le contenu du fichier de ~57Mo
 * On connecte 2 flux à travers la méthode pipe()
 * Attention pipe() ne gère pas les erreurs automatiques
 * Il va falloir le faire manuellement à travers .on()
 * Via le protocole HTTP la fiabilité des données est garantie + la gestion des erreurs que vous allez faire = 0 corruption
 */
const url = 'https://raw.githubusercontent.com/dr5hn/countries-states-cities-database/refs/heads/master/json/countries%2Bstates%2Bcities.json'
console.time('start')
get(url, function(res) {
    const localJsonFilename = createWriteStream('countries.json') // création flux d'écriture
    res.pipe(localJsonFilename) // connexion de 2 flux via la méthode pipe()
    localJsonFilename.on('finish', function() {
        console.log('On a récupéré le fichier dans son intégralité')
        console.timeEnd('start')
    })
    res.on('data', function(chunk) {
        console.log('Donnée reçu', chunk.toString())
    })
    res.on('error', function(err) {
        // suppression du fichier en cas d'erreur avec unlink
        unlink('countries.json')
        console.error('erreur côté serveur', err.message)
    })
    localJsonFilename.on('error', function(err) {
        unlink('countries.json')
        console.error('erreur en local', err.message)
    })
})
