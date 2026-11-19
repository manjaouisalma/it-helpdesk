import express from 'express'
import {Register,login} from '../controllers/authController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { authorizeRole } from '../middleware/authorizeRole.js'

const router=express.Router()

router.post('/register',Register)
router.post('/login',login)

router.get('/user',authMiddleware,authorizeRole("user"),(req,res)=>{
    res.status(200).json({
        message:"Welcom User"
    })
});

router.get('/admin',authMiddleware,authorizeRole("admin"),(req,res)=>{
    res.status(200).json({
        message:"Welcom Admin"
    })
});

router.get('/agent',authMiddleware,authorizeRole("agent"),(req,res)=>{
    res.status(200).json({
        message:"Welcom Agent"
    })
})

export default router

