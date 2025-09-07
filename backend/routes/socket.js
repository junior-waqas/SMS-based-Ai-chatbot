import { Server } from "socket.io";
import cors from "cors"

let io

// piggy bagging io sockets onto http server,, upgrade
function init(httpServer) {
    io = new Server(httpServer, {
        cors: { origin: "*" }
    })
    //listening for client connection 
    io.on('connection', (socket) => {
        //socket param represts connection object for every client 
        console.log("new client connected : ", socket.id)
    })

}


// if somebody needs the socket server they can import this and they will have it 
function getIo() {
    if (!io) { throw new Error("socket.io not initialized") }
    return io
}


export  { init, getIo }