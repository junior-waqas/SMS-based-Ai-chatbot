import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useState } from "react"

export default function InteractionLogs({smsRows}) {
  
  // fucntion to truncate text 
  function truncateString(str,num){
    if(str.length <= num){return str}
    return str.slice(0, num) + "..."
  }

  return (
    // intercation logs card with static data
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Interaction Logs</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Phone</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {smsRows.map((row) => (
              <TableRow key={row.message_id}>
                <TableCell >{ row.sender_phone_number}</TableCell>
                <TableCell>SMS</TableCell>
                <TableCell >{truncateString(row.content, 40)}</TableCell>
                <TableCell>{row.timestamp}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}