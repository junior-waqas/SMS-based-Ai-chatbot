const sqlite3 = require('sqlite3').verbose()

const db = new sqlite3.Database(':memory:')

//using db.derialiaze to run the db call in seuquesnce 

db.serialize(() => {
  //sql statemetn 
  const createTableSms = `CREATE TABLE sms_messages(
    message_id INTEGER PRIMARY KEY AUTOINCREMENT,
    direction TEXT, 
    sender_phone_number TEXT,
    receiver_phone_number TEXT,
    content TEXT,
    timestamp TEXT
  )`


  //executing the sql statmenet  
  db.run(createTableSms,(err)=>{
    if(err){console.log('Error crreating table:',err.message)}
    else{console.log('Table creation success')}
  })


})

//if someone imports our file we give me the db itself
module.exports = db
