import User from "../models/User.js"
import bcrypt from 'bcrypt'

export const getAgent = async (req, res) => {
    try {
        const { status } = req.query;
        const filter = { role: "agent" };

        if (status === "true" || status === "false") {
            filter.isActive = status === "true";
        }

        const agents = await User.find(filter);
        res.status(200).json({
            message: "La liste des Agents",
            Agent: agents
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const DeleteAgent=async(req,res)=>{
    try{
        const deleteUser=await User.findByIdAndDelete(req.params.id)
        if(!deleteUser){
            return res.status(404).json({
                message:"Agent not found"
            })
        }
        res.status(200).json({
            message:"Agent Supprimer avec succes"
        })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}


export const AjouterAgent=async(req,res)=>{
    try{
        const{nom,email,password,isActive}=req.body
        if(!nom ||!email || !password){
            return res.status(400).json({
                message:"Tous les champs sont obligatoires"
            })
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Le mot de passe doit contenir au moins 6 caractères" })
        }
        const passwordHash=await bcrypt.hash(password,10)
        const createAgent=await User.create({
            nom,
            email,
            password:passwordHash,
            isActive:isActive,
            role:"agent"
        })
        if(createAgent){
            return res.status(201).json({
                message:"Agent creer avec succes"
            })
        }
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }

}

export const getUsers=async(req,res)=>{
    try{
        const users = await User.find({role:"user"});
        res.status(200).json({
            message:"La liste des users",
            users:users
        })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

export const ToggleAgent=async(req,res)=>{
    try{
        const agent=await User.findOne({
            _id:req.params.id,
            role:"agent"
        })
        if(!agent){
            return res.status(404).json({
                message:"Agent no found"
            })
        }
        agent.isActive=!agent.isActive
        await agent.save()
        res.status(200).json({
            message:agent.isActive
            ? "Agent activé avec succès"
            : "Agent désactivé avec succès",
            agent
        })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }

}