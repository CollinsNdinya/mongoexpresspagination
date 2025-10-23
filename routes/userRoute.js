import express from 'express'
import paginatedResults from '../middleware/paginatedResults.js'
import { getUsers } from '../controllers/userController.js'
import User from '../models/userModel.js'



const route = express.Router()



route.get('/getUsers', paginatedResults(User), getUsers)




export default route