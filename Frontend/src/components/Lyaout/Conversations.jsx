import { useState } from "react"
import ConversationListCard from "./ConversationListCard"
import ChatViewer from "./ChatViewer"


function Conversations({smsRows}) {
  
  const [selectedUser, setSelectedUser] = useState(null)

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <ConversationListCard onSelectUser={setSelectedUser} smsRows = {smsRows} />
      <ChatViewer user={selectedUser} smsRows = {smsRows} />
    </div>
  )
}

export default Conversations