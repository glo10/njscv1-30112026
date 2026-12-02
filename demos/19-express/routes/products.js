const express = require('express');
const router = express.Router();

router.get('/', function(_, res) {
    // res.render() automatiquement Express va chercher les fichiers ou dossiers
    // directement depuis le dossiers views/
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(function(res) {
        return res.json()
    }).then(function(data) {
        const products = data.map(function(p) {
            return { name: p.title, description: p.body}
        })
        // views/products/list.ejs
        res.render('products/list', { title: 'Liste des produits', products });
    }).catch(function() {
        throw new Error('Erreur de chargement des produits depuis l\'API externe')
    })
});

// accessible via /products/raw
router.get('/raw', async function(_, res){
    res.json(await fetch('https://jsonplaceholder.typicode.com/posts').then((res) => res.json()) )
})

module.exports = router; // en ESM export default router
