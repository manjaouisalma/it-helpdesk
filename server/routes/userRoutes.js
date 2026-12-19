import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { authorizeRole } from '../middleware/authorizeRole.js'
import { getAgent ,getUsers, AjouterAgent,DeleteAgent ,ToggleAgent} from '../controllers/UserController.js'

const router=express.Router()
router.use(authMiddleware)
router.get('/agent',authorizeRole("admin"),getAgent)
router.get('/',authorizeRole("admin"),getUsers)
router.post('/createAgent',authorizeRole("admin"),AjouterAgent)
router.delete('/agent/:id',authorizeRole("admin"),DeleteAgent)
router.patch('/agent/:id/status',authorizeRole("admin"),ToggleAgent)

export default router

