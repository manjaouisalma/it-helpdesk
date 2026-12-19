import express from 'express'
import authRoutes from './authRoutes.js'
import ticketRoutes from './ticketRoutes.js'
import userRoutes from './userRoutes.js'
import interventionRoutes from './interventionRoutes.js'
import profileRoutes from './profileRoutes.js'
import notificationRoutes from './notificationRoutes.js'
const router = express.Router()

router.use('/auth', authRoutes)
router.use('/tickets', ticketRoutes)
router.use('/users', userRoutes)
router.use('/interventions',interventionRoutes)
router.use('/Profile',profileRoutes)
router.use('/notifications',notificationRoutes)
export default router