import { model, Schema } from 'mongoose'

const userSchema = Schema({
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    birthday: { type: Date},
    isAdmin: { type: Boolean},
    size:  {type: Number}
})
export default model('User', userSchema)