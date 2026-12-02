const { findAll, findRaw } = require('../models/product-model')
async function renderList(_, res) {
    const products = await findAll()
    res.render('products/list', { title: 'Liste des produits', products });
}

async function renderRawJson(_, res){
    const rawData = await findRaw()
    res.json(rawData)
}

module.exports = {
    renderList,
    renderRawJson
}