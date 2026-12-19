import User from "../models/User.js"

export const getMyProfile=async(req,res)=>{
    try{
        const user=await User.findById(req.user.id)
        .select("-password")
        res.status(200).json({
            nom:user.nom,
            email:user.email,
            role:user.role,
            isActive:user.isActive,
            createdAt:user.createdAt
        })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}