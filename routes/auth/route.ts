import express from 'express'
import {registerAuth,login,me,refreshAccessToken,register,logout} from '../../features/auth/controllers/controllers'
import { isAuthenticated } from '../../middlewares/auth.middleware'
const router = express.Router()
router.post('/registerAuth',registerAuth)
router.post('/register',register)

router.post('/login',login)
router.get('/me',isAuthenticated,me)
router.get('/refreshToken',refreshAccessToken)
router.get('/logout',isAuthenticated,logout)
export default router