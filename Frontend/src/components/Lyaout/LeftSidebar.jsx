import React from 'react'
import { Link } from "react-router-dom"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Home, List, Activity, Settings, LogOut } from "lucide-react"

export default function LeftSidebar() {
  return (
    <Card className="h-screen w-64 flex flex-col p-3 rounded-none">
      <nav className="flex-1 space-y-2">
        <Button variant="ghost" className="w-full justify-start  hover:bg-blue-500 hover:text-white">
          <Home className="mr-2 h-4 w-4" /> Dashboard
        </Button>

        {/* Interaction log button will load conversations.js */}

        <Link to="/logs" className="w-full">
          <Button variant="ghost" className="w-full justify-start hover:bg-blue-500 hover:text-white">
            <List className="mr-2 h-4 w-4" /> Interaction Logs
          </Button>
        </Link>



        {/*03:  Settings card */}
            <Card className="flex-1 overflow-auto">
              <CardHeader>
                <CardTitle>Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  <AccordionItem value="system">
                    <AccordionTrigger>System Settings</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm text-gray-600">default</p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="sms">
                    <AccordionTrigger>SMS Gateway</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm text-gray-600">default</p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="api">
                    <AccordionTrigger>API Settings</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm text-gray-600">default</p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
      </nav>

      {/* Logout pinned at bottom */}
      <Button variant="ghost" className="w-full justify-start mt-auto text-red-500">
        <LogOut className="mr-2 h-4 w-4" /> Logout
      </Button>
    </Card>
  )
}