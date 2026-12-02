async function findAll() {
    return fetch('https://jsonplaceholder.typicode.com/posts')
    .then(function(res) {
        return res.json()
    })
    .then(function(data) {
        const products = data.map(function(p) {
            return { name : p.title, description: p.body}
        })
        return products
    })
}

async function findRaw() {
    return fetch('https://jsonplaceholder.typicode.com/posts')
    .then(function(res) {
        return res.json()
    })
}

module.exports = {
    findAll,
    findRaw
}