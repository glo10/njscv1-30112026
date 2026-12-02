import express from 'express'
import { getDocumentation } from '../middlewares/index-controller.js'
const indexRouter = express.Router()
indexRouter.get('/', getDocumentation)
export default indexRouter