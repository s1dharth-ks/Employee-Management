import express from "express"
import dotenv from "dotenv"
import connection from "./config/db.js"
dotenv.config()

import employeeRoute from "./router/employeeRouter.js"
import userRoute from "./router/userRouter.js"
const server = express()
const PORT = process.env.PORT
server.use(express.json())
server.use(express.static('./public'))
connection()
server.use("/user",userRoute)


server.use("/employee",employeeRoute)

server.listen(PORT,()=>{
    console.log(`starting server: ${PORT}`);
})

