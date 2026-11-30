import express from "express"
import dotenv from "dotenv"
import connection from "./config/db.js"
dotenv.config()

import userRoute from "./router/userRouter.js"
const server = express()
const PORT = process.env.PORT
server.use(express.json())
server.use(express.static('./public'))
connection()
server.use("/employee",userRoute)

server.listen(PORT,()=>{
    console.log(`starting server: ${PORT}`);
})

