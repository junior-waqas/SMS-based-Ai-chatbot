import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { MessageSquare } from "lucide-react"

export default function TotalMessagesCard({ count = 0 }) {
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          Total Messages
        </CardTitle>
        <MessageSquare className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{count}</div>
        <p className="text-xs text-muted-foreground">
          Messages processed overall
        </p>
      </CardContent>
    </Card>
  )
}
