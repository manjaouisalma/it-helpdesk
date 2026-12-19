import mongoose from "mongoose";

const SchemaIntervention=mongoose.Schema({
    ticket:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Ticket"
    },
    agent:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users"
    },
    description:{
        type:String,
        required:true
    },
    duree:{
        type:Number,
        default:0
    },

},{
    timestamps: true
})

const Intervention = mongoose.model("Intervention",SchemaIntervention)
export default Intervention