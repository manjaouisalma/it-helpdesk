export const authorizeRole=(role)=>{
    return (req,res,next)=>{
        //console.log("Role demandé:", role)
        //console.log("Role utilisateur:", req.user.role)
        if(req.user.role !== role){
            return res.status(403).json({
                message:"Forbidden"
            })
        }
        next()
    }

}