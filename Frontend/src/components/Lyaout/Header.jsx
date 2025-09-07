import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, User } from "lucide-react"

export default function Header() {
  return (
    <Card className="h-16 w-full flex flex-row items-center justify-between px-6 rounded-none border-b">
      {/* Left side: Title */}
      <h1 className="text-xl font-semibold">AI BOT</h1>

      {/* Right side: Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>

        {/* User Profile */}
        <Button variant="ghost" className="flex items-center gap-2">
          <User className="h-5 w-5" />
          <span className="hidden md:inline">Admin</span>
        </Button>
      </div>
    </Card>
  )
}
