import express from 'express'
import ConnDB from './config/db.js'
import "dotenv/config"
import router from './routes/index.js'
import cors from "cors"
const app=express()
app.use(express.json())
app.use(cors())
app.use('/api',router)

const StartServer =async()=>{
    await ConnDB();

    app.listen(process.env.PORT,()=>{
    console.log(`votre app est excutre sur http://localhost:${process.env.PORT}`)
})
}
StartServer()