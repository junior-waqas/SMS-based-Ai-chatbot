import db from "../Databases/db.js"
import getAiResponse from "./aiController.js"
import smsSender from "./smsSendingController.js"
import { getIo } from "../routes/socket.js"


const handleSMSWebhook = async (req, res) => {
    //getting all the fields using object destructuring 
    const { sender, message, receivedAt } = req.body
    console.log(`Received sms from :  ${sender},  message : ${message} , time : ${receivedAt}`)
    res.status(200).send("message received succefully")
    //converting the date to readable format 
    const date = new Date(receivedAt)
    //inserting the user sent sms to db 
    db.run('INSERT INTO sms_messages (direction, sender_phone_number, receiver_phone_number, content, timestamp) VALUES(?,?,?,?,?)', ["incoming", sender, "+923455555", message, date.toLocaleString()], function (error) {
        if (error) { console.log('Recevied a message but failed to inser in db', error.message) }
        else { console.log(`Received a message and db updated, row added at `, this.lastID) }
        //sending the new row using web sockets to clients
        db.get("SELECT *  FROM sms_messages WHERE message_id = ?", [this.lastID], (error, row) => {
            if (error) { console.log("Couldnt retrieve the last row : ", error.message) }
            else {
                //bringing io here 
                const io = getIo()
                io.emit("new_row", row)
                console.log("sent the new row to client")
            }
        })


    })
    //forwarding it to the ai 
    const aiResponse = await getAiResponse(message)
    if (aiResponse) {
        await smsSender(sender, aiResponse)
    }
}

export default handleSMSWebhook