import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { authorizeRole } from '../middleware/authorizeRole.js'
import { CreateIntervention,getIntervention } from '../controllers/InterventionController.js'

const router=express.Router()
router.use(authMiddleware)
router.post('/',authorizeRole("agent"),CreateIntervention)
router.get('/my-interventions',authorizeRole("agent"),getIntervention)


export default router