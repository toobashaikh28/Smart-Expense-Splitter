import dns from "dns";
dns.setDefaultResultOrder("ipv4first");

import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./server/config/db.js"

dotenv.config()

connectDB()

const app = express()
app.use(cors())
app.use(express.json())

app.get("/api/health", (req,res) => {
    res.json({ status: "ok", message: "Server is running" });
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})