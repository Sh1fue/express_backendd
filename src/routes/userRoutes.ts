import {Router} from 'express'
import * as userController from '../Controllers/userControllers'



const router = Router()
router.get('/', userController.getUsers)
router.post('/register', userController.createUser)
router.get('/login', userController.login)