import axios from "axios"

export const registerUser=async(userData)=>{
    try{
        const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        userData
    )
    return response.data
    }catch(error){
        console.log(error)
        throw error
    }

}

export const loginUser=async(userData)=>{
    try{
        const response = await axios.post(
            "http://localhost:5000/api/auth/login",
            userData
        )
        return response.data
    }catch(error){
        console.log(error)
        throw error
    }

}