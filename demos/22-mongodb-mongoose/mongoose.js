import { mongoose} from 'mongoose'
import UserModel from './schemas/user-model.js'
process.loadEnvFile('.env')
try {
    const res = await mongoose.connect(process.env.MONGO_DB_LOCAL)
    if(res.connection.readyState === 1) { // on est connecté ici
        console.log('OK')
    } else {
       throw new Error('KO')
    }
} catch(error) {
    process.exit(1)
}

const caro = new UserModel({ firstname: 'Caro', lastname: 'Caro', size: 185})
// créer le document
caro.save()
.then(res  => console.log('caro ok', res))
.catch(error  => console.error('caro ko', error))
// Lecture
UserModel.find()
.then(res  => console.log('lecture ok', res))
.catch(error  => console.error('lecture ko', error))