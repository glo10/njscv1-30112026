import { model, Schema } from 'mongoose'

export default model('Product', Schema({
    reference: { type: String, required: true },
    description: { type: String, required: true },
}))