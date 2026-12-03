import express from 'express'
import { getDocumentation } from '../controllers/index-controller.js'
const indexRouter = express.Router()
indexRouter.get('/', getDocumentation)
export default indexRouter