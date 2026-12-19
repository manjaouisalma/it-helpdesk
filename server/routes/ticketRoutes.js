import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { authorizeRole } from '../middleware/authorizeRole.js'
import {AjouterTicket,getTicket,DeleteTicket,assignTicket,getTicketById,
    getStats,getMyTickets,UpdateStatus,getAgentState,MesTickets,deleteOpenTickets,
    UpdateOpenTickets,getUserState
} from '../controllers/TicketController.js'

const router=express.Router()
router.use(authMiddleware)
router.post('/createTicket',authorizeRole("user"),AjouterTicket)
router.get('/stats', authorizeRole("admin"), getStats)  
router.get('/',getTicket)
router.delete('/:id',authorizeRole("admin"),DeleteTicket)
router.put('/:id',authorizeRole("admin"),assignTicket)
router.get('/my-tickets',authorizeRole("agent"),getMyTickets)
router.get('/mes-tickets',authorizeRole("user"),MesTickets)
router.get('/dashboard',authorizeRole("agent"),getAgentState)
router.get('/userDashboard',authorizeRole("user"),getUserState)
router.get('/:id',getTicketById)
router.put('/:id/status',authorizeRole("agent"),UpdateStatus)
router.delete('/mes-tickets/:id',authorizeRole("user"),deleteOpenTickets)
router.put('/modifier/:id',authorizeRole("user"),UpdateOpenTickets)


export default router

