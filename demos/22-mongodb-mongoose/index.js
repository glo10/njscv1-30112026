/**
 * 1. Installation via npm
 * 2. Connexion à la base de données (serveur de BDD accessible)
 * 3. Choisir la base de données
 * 
 * Correspondances vocabulaires entre MongoDB et SQL
 * Collection avec MongoDB => les tables avec SQL
 * Document avec MongoDB => tuple ou entrée ou enregistrement ou ligne
 * attributs avec MongoDB => colonnes en SQL
 * 
 * MongoDB : pas de schéma relationnel défini ou du moins ce schéma est flexible
 * 
 * Pour simplifier un document = du JSON (JavaScript Object Notation = un objet littéral JS)
 */
import { MongoClient } from 'mongodb'

process.loadEnvFile('.env')
const {MONGO_DB_LOCAL} = process.env
const client = new MongoClient(MONGO_DB_LOCAL)

// CRUD (CREATE READ UPDATE DELETE)
// Ajout d'un utilisateur
try {
    await client.connect()
    // Ici on est sûre d'être connecté
    const demoDb = client.db('demos')
    const userCollection = demoDb.collection('users')
    const productCollection = demoDb.collection('products')
    const oneUser = await userCollection.insertOne({ firstname: 'John', lastname: 'Doe'})
    const manyUsers = await userCollection.insertMany([
        {
            name: 'Alice',
            age: 30
        },
        {
            title: 'Charles',
            isAdmin: false
        }
    ])
    console.log('oneUser', oneUser, 'manyUsers', manyUsers)
    // Lecture
    const users = await userCollection.find().toArray() // find() retourne un curseur (pointeur vers les données non exploitable) 
    console.log('users', users)
    // Modification
    await userCollection.updateOne({ firstname: 'John'}, { $set : { email: 'john@gmail.com', lastname: 'Dominguez', age: 45 }})
    // Suppression
    await userCollection.deleteOne({ title: 'Charles'})
} catch(err) {
    console.log('error MG', err)
}
