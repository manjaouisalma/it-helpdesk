import bcrypt from 'bcrypt'
import User from '../models/User.js';
import jwt from 'jsonwebtoken'

export const Register=async(req,res)=>{
    try{
        const {nom,email,password}=req.body
        if(!nom || !email || !password){
            return res.status(400).json({
                message:"Tous les champs doit etre obligatoire"
            })
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if(!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Email invalide"
            })
        }
        const emailExiste=await User.findOne({email})
        if(emailExiste){
            return res.status(400).json({
                message:"Email already existe"
            })
        }
        if(password.length < 8){
            return res.status(400).json({
                message:"le passwoed doit etre minimume 8 caracter"
            })
        }
        const passwordHash=await bcrypt.hash(password,10)
        const users=await User.create({
            nom,
            email,
            password:passwordHash
        })
        res.status(201).json({
            message:"User creer avec succes",
            users:users
        })

    }catch(error){
        res.status(500).json({message:error.message})
    }
}

export const login=async(req,res)=>{
    try{
        const {email,password}=req.body
        const emailExiste=await User.findOne({email})
        if(!emailExiste){
            return res.status(404).json({
                message:"Email nexiste pas"
            })
        }
        const passwordVerifie=await bcrypt.compare(password,emailExiste.password)
        if(!passwordVerifie){
            return res.status(404).json({
                message:"Password n'existe pas"
            })
        }
        const token=jwt.sign(
            {
                id:emailExiste._id,
                role:emailExiste.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            }
        )
        res.status(200).json({
            message:"User connecte avec succes",
            token,
            user:{
                id:emailExiste._id,
                email:emailExiste.email,
                role:emailExiste.role
            }
        })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

