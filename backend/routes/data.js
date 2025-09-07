import { Router } from "express";
import db from "../Databases/db.js";
import nodemon from "nodemon";
const router = Router()


//to get total number of messages 
router.get('/total_messages',(req,res)=>{
   //calling db 
  db.all("SELECT * FROM sms_messages",[],(err,rows)=>{
    if(err){
        console.error('Error loading form db: ',err.message)
        return res.status(500).json({error:err.message})
    }

    console.log('all rows were retrieved from sms_message')
    res.status(200).json(rows)
  })
})

export default router