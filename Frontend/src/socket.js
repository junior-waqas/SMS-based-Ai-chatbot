import { io } from "socket.io-client";

const url = "http://localhost:8383"

export const socket = io (url, {
    transports:["websocket"]
})