import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import authRoutes from "./src/Routes/authRoutes.js"
import doctorRoutes from "./src/Routes/doctorRoutes.js"
import patientRoutes from "./src/Routes/patientRoutes.js"

dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())

const Port = process.env.PORT || 2025

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/doctors", doctorRoutes)
app.use("/api/patients", patientRoutes)

app.get("/",(req,res)=>{
    res.send("Hospital Management Server is running")
})

app.listen(Port,()=>{
    console.log(`Server is running on http://localhost:${Port}`);
})