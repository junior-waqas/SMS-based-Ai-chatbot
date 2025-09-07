
import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Dashboard from './components/Lyaout/Dashboard'

import ChatViewer from './components/Lyaout/ChatViewer'
import ConversationListCard from './components/Lyaout/ConversationListCard'
import Conversations from './components/Lyaout/Conversations'
import { socket } from './socket.js'






function App() {
  const [smsRows, setSmsRows] = useState([])
  const [isLoading, setIsloading] = useState(true)


  //using use effect to get data from backend api
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:8383/api/total_messages")
        const data = await res.json()
        setSmsRows(data)
      } catch (error) {
        console.error("fetching data error: ", error)
      } finally {
        setIsloading(false)
      }
    }
    fetchData()
  }, [])

  // we need to connect to socket server and for that we need to establish the connection in useeffect
  useEffect(() => {
    socket.on("connect",()=>{
      console.log("connected to the socket : ",socket.id)
    })
    // when a new message is either send or receieved on db 
    socket.on("new_row",(row)=>{
      console.log("info of the new sms receiced : ",row)
      setSmsRows((perv)=>[...perv, row])
    })
    //use effect clean up 
    socket.off("connect")
  }, [])





  //if we are loading we print out loading on ui 
  if (isLoading) { return <p>Loading data from backend</p> }
  console.log("we got in app.jsx : ", smsRows)
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard smsRows={smsRows} />} />
        <Route path="/logs" element={<Conversations smsRows={smsRows} />} />
      </Routes>
    </Router>

  )
}

export default App
