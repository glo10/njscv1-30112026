const checkLoginMiddleware = (req, res, next) => {
    const { login } = req.params
    if(login && login.length > 3) {
        // on crée une nouvelle propriété login dans l'objet req dispos pour les prochains middlewares
        req.login = req.params.login
        next()
    } else {
        next(new Error('login doit avoir au moins 4 caractères'))
    }
}

module.exports = {
    checkLoginMiddleware
}