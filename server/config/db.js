import mongoose from 'mongoose'

const ConnDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Data Base Connected Succesfuly")
    }catch(error){
        console.log(error.message)
        throw error
    }
}

export default ConnDB;