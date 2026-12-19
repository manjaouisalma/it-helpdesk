import mongoose from "mongoose";

const ShemaTicket=mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true,
        enum:["Hardware", "Software", "Network", "Access", "Other"],
    },
    priority:{
        type:String,
        required:true,
        enum:["Low", "Medium", "High", "Critical"],
        default:"Medium"
    },
    status:{
        type:String,
        required:true,
        enum:["Open", "In Progress", "Pending", "Resolved", "Closed"],
        default:"Open"
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users",
        //required:true
    },
    assignedTo:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users",
        default:null
    },
    resolvedAt:{
        type:Date,
    },
},{
    timestamps: true
})

const Ticket=mongoose.model("Ticket",ShemaTicket)

export default Ticket