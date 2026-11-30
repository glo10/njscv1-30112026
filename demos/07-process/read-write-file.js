import { readFile, writeFile } from 'node:fs'

const user = {
    firstname: 'T',
    lastname: 'S'
}

writeFile('user.txt', JSON.stringify(user, false, 4), function(error) {
    if(error) console.error('Erreur écriture', error)
    else console.log('écriture OK')
})

readFile('user.txt', function(err, data) { // data est un Buffer (hexadecimal) pour l'avoir en clair data.toString()
    if(!err) console.log(
        'données stockées en texte',
        data.toString(), 
        'transformé en objet pour la manipulation JS', JSON.parse(data))
    else {
        console.log('Erreur lecture', err)
    }
})