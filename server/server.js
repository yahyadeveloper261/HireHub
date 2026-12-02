import "dotenv/config";
import express from 'express'
import { router } from "./routes/authRoutes.js";
import { dbConnection } from "./config/db.js";
const app=express()
app.use(express.json())
app.get("/",(req,res)=>{
    res.send("Hirehub is running")
})
app.use("/api",router)
const port=process.env.PORT||300;
app.listen(port,()=>{
    console.log(`http://localhost:${port}`)
})
dbConnection();