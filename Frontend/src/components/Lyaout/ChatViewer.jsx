import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

// Fake messages for now
const messages = [
  { id: 1, type: "received", text: "Hello, bot!", timestamp: "12:00" },
  { id: 2, type: "sent", text: "Hi! How can I help you today?", timestamp: "12:01" },
  { id: 3, type: "received", text: "What’s the weather?", timestamp: "12:02" },
  { id: 4, type: "sent", text: "It’s sunny today ☀️", timestamp: "12:03" },
]

export default function ChatViewer({ user }) {
  // if a user isnt sleectiong we say slect a user to load convo which will be defualt 
  if (!user) {
    return (
      <Card className="w-full md:w-2/3">
        <CardContent className="flex items-center justify-center h-[400px] text-gray-500">
          Select a conversation to view chat
        </CardContent>
      </Card>
    )
  }

  return (
    //
    <Card className="w-full md:w-2/3">
      <CardHeader>
        <CardTitle>Chat with {user.phone}</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] space-y-3 mb-5">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[70%] p-2 rounded-lg text-sm ${
                m.type === "received"
                  ? "bg-gray-200 text-left"
                  : "bg-blue-500 text-white ml-auto"
              }`}
            >
              {m.text}
              <div className="text-[10px] opacity-70 mt-1">{m.timestamp}</div>
            </div>
          ))}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
