import Intervention from "../models/intervention.js"
import Ticket from "../models/Ticket.js"

export const CreateIntervention=async(req,res)=>{
    try{
        const {ticket:ticketid,description,duree}=req.body
        const ticket=await Ticket.findById(ticketid)
        if(!ticket){
            return res.status(404).json({
                message:"Ticket not found"
            })
        }
        if(ticket.assignedTo?.toString()!==req.user.id){
            return res.status(403).json({
                message:"Ce ticket n'est pas a vous"
            })
        }
        if(description === " "){
            return res.status(400).json({
                messages:"La description doit d'etre remplis"
            })
        }
        const createIntv=await Intervention.create({
            ticket:ticket._id,
            agent:req.user.id,
            description,
            duree
        })
        if(createIntv){
            return res.status(201).json({
                message:"intervention creer avec succes",
                createIntv
            })
        }
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

export const getIntervention=async(req,res)=>{
    try{
        const intervention=await Intervention.find({agent:req.user.id})
        .populate("ticket","title")
        .sort({createdAt:-1})
        res.status(200).json({
            message:"La liste des interventions",
            intervention:intervention
        })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}