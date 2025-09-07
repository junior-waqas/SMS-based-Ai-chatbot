import express from "express";
import handleSMSWebhook from "./controllers/smsReceivingController.js";
import smsSender from "./controllers/smsSendingController.js";
import getAiResponse from "./controllers/aiController.js";
import db from "./Databases/db.js";
import router from "./routes/data.js";
import { createServer } from "http";
import {init, getIo} from "./routes/socket.js"
import cors from "cors"
const app = express() 
const PORT = 8383

//creating http server 
const httpSever = createServer(app)
//sending the httpp server to socket file 
init(httpSever)

//middle ware to parse url encoded bodies form webhooks
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cors({
    origin:"*"
}))
//when we get a webhook post handlesmswebhook will deal with it 
app.post('/',handleSMSWebhook)
//when we git data api requests 
app.use("/api",router)



// const run = async()=>{
//     let message = " hi hows the weather in pakistan "
//     const res = await getAiResponse(message)
//     console.log(res)
// }

// run()
// console.log(output)
httpSever.listen(PORT,()=>{
    console.log(`SERVER STARTED AT ${PORT}`)
})