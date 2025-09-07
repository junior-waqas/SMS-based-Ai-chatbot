import { createContext, useState, useContext } from 'react';
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import TotalMessagesCard from './TotalMessagesCard';
import ActiveSessionsCard from './ActiveSessionsCard';
import InteractionLogs from './InteractionLogs';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"



export default function Dashboard({smsRows}) {
  
let total_messages = smsRows.length

 

  // fake data for charts
  const userStatsData = [
    { day: "Mon", users: 30 },
    { day: "Tue", users: 50 },
    { day: "Wed", users: 40 },
    { day: "Thu", users: 70 },
    { day: "Fri", users: 60 },
  ]
  return (
    <div className="flex h-screen">
      {/* Left Sidebar */}
      <LeftSidebar />


      <div className="flex flex-col flex-1">
        {/* header for log and all  */}
        <Header />
        {/* Main Section */}
        <main className="flex-1 p-6 bg-gray-50 overflow-auto">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-6">
            {/* total message card with one prop thats is for total messages */}
            <TotalMessagesCard count={total_messages} />
            {/* active session card for active sessions */}
            <ActiveSessionsCard count={87} />
            {/*01:  User Stats  graph card*/}
            <Card className="mb-4">
              <CardHeader>
                <CardTitle>User Statistics</CardTitle>
              </CardHeader>
              <CardContent className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={userStatsData}>
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke="#2563eb" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/*02:  Monitoring card for API */}
            <Card className="mb-4">
              <CardHeader>
                <CardTitle>Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <Alert variant="destructive">
                  <AlertTitle>API Failure</AlertTitle>
                  <AlertDescription>AI API outage detected</AlertDescription>
                </Alert>
              </CardContent>
            </Card>

           
          </div>
          <InteractionLogs smsRows = {smsRows} />
        </main>
      </div>

    </div>
  )
}