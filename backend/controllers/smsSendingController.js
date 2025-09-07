

import db from "../Databases/db.js"
import { getIo } from "../routes/socket.js";



const smsSender = async (recipient, message) => {
   
    const deviceId = process.env.SMS_GATEWAY_DEVICE_ID


    try {
        const res = await fetch(`https://api.textbee.dev/api/v1/gateway/devices/${deviceId}/send-sms`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': process.env.SMS_GATEWAY_API_KEY,
            },
            body: JSON.stringify({
                recipients: [recipient],
                message: message
            })
        })


        //if we get a bad response 
        if (!res.ok) {
            const errText = await res.text();   // <-- only exists here
            throw new Error(`Error in sms api ${res.status} → ${errText}`)
        }

        //if nothing bad happens we json the res  and output it 
        const data = await res.json()
        console.log("SMS was sent succesfully ", data, message)
        //i also wana create a date object from which i can dates 
        const date = new Date();

        db.serialize(() => {
            db.run("INSERT INTO sms_messages (direction, sender_phone_number, receiver_phone_number, content, timestamp) VALUES (?,?,?,?,?)", ['outgoing', "923492323", recipient, message, date.toLocaleString()], function (err) {
                if (err) { console.log('error inserting data in db', err.message) }
                else { console.log(`insert Succeful, row ID is ${this.lastID}`) }

                //we have to retreive this last row and send it to clients using webockets
                db.get("SELECT * FROM sms_messages WHERE message_id = ?", [this.lastID], (err, row) => {
                    if (err) { console.log("failed to get row for sending to sockets :", err.message) }
                    else {

                        // getting socket server 
                        let io = getIo()
                        io.emit("new_row", row)
                        console.log("sent the new row to client")
                    }
                })
            })
        })

    } catch (error) {
        console.error(`an error ocured ${error}`)
    }
}


export default smsSender