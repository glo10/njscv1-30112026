# Methodologie mise en place d'un router et des routes avec Express

1. Définir les routes dans /routes (pour chaque route, associer une vue ou une réponse JSON en direct)
- 1 fichier route par thématique (par exemple users.js, products.js, catalogs.js, etc)
- 1 fichier route possède 1 ou plusieurs routes
- Une route est caractérisé par une méthode HTTP et une ressource (JSON, une vue, etc.)
- Attention l'ordre des routes a une importance, 1ère route qui match traite la requête. Ensuite, cette route selon son implémentation peut être un middleware donc avoir la capacité de transmettre la requête a une autre route ou retourner une réponse finale

2. Importer les routes (routers) dans app.js

3. Utiliser les routes importés à travers app.use('racine commun à toutes les routes', router)

4. Créer vos vues (la couche de présentation) dans /views
