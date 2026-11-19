import express from 'express'
import ConnDB from './config/db.js'
import "dotenv/config"
import router from './routes/authRoute.js'
const app=express()
app.use(express.json())
app.use('/api/auth',router)

app.get('/',(req,res)=>{
    res.send("Hello Server")
})

const StartServer =async()=>{
    await ConnDB();

    app.listen(process.env.PORT,()=>{
    console.log(`votre app est excutre sur http://localhost:${process.env.PORT}`)
})
}
StartServer()