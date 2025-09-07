import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useState } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { List } from "lucide-react"

// Fake data for now
const users = [
  { id: 1, phone: "+123456789", lastMessage: "Thanks!", lastActive: "2025-08-19 12:15" },
  { id: 2, phone: "+987654321", lastMessage: "Service unavailable", lastActive: "2025-08-19 12:12" },
]

function Conversations({ onSelectUser,smsRows }) {
  const [selected, setSelected] = useState(null)
  console.log('form conversations',smsRows.length)
  return (
    <Card className="w-full md:w-1/3">
      <CardHeader>
        <CardTitle className="text-center">Conversations</CardTitle>
           <Link to="/" className="w-full">
           {/* back to dashboard button  */}
          <Button variant="ghost" className="w-2/7 justify-start hover:bg-blue-500 hover:text-white border-2 border-blue-500">
            Back to Dashboard
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {/* left scrolling area for all numbers */}
        <ScrollArea className="h-[400px]">
          <div className="space-y-2">
            {/* getting all users and mapping them to dom  */}
            {users.map((u) => (
              <div
                key={u.id}
                onClick={() => {
                  setSelected(u.id)
                  onSelectUser(u)
                }}
                className={`p-3 rounded-md cursor-pointer border ${
                  selected === u.id ? "bg-blue-100 border-blue-400" : "hover:bg-gray-100"
                }`}
              >
                <p className="font-medium">{u.phone}</p>
                <p className="text-xs text-gray-500 truncate">{u.lastMessage}</p>
                <p className="text-xs text-gray-400">Last Active: {u.lastActive}</p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

export default Conversations