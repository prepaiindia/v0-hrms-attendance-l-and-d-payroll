"use client"

import { useState } from "react"
import { attendanceRecords } from "@/lib/dummy-data"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Filter, Download, CalendarIcon, MapPin, Fingerprint, Camera } from "lucide-react"
import { format } from "date-fns"

export default function TimeLogsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [date, setDate] = useState<Date | undefined>(new Date())

  const filteredRecords = attendanceRecords.filter(
    (record) =>
      record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.employeeId.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getMethodIcon = (method: string) => {
    switch (method) {
      case "biometric":
        return <Fingerprint className="w-4 h-4" />
      case "face":
        return <Camera className="w-4 h-4" />
      case "geo":
        return <MapPin className="w-4 h-4" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-success/10 text-success border-success/30"
      case "late":
        return "bg-warning/10 text-warning border-warning/30"
      case "half_day":
        return "bg-chart-3/10 text-chart-3 border-chart-3/30"
      case "on_leave":
        return "bg-primary/10 text-primary border-primary/30"
      case "absent":
        return "bg-destructive/10 text-destructive border-destructive/30"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Time Logs</h1>
          <p className="text-muted-foreground">Detailed attendance records and time tracking</p>
        </div>
        <Button variant="outline" className="border-border text-foreground hover:bg-accent bg-transparent">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or employee ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input border-border text-foreground"
              />
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="border-border text-foreground hover:bg-accent bg-transparent">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  {date ? format(date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-popover border-border" align="end">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
              </PopoverContent>
            </Popover>
            <Button variant="outline" className="border-border text-foreground hover:bg-accent bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Time Logs Table */}
      <Card className="bg-card border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground">Employee</TableHead>
                <TableHead className="text-muted-foreground">Date</TableHead>
                <TableHead className="text-muted-foreground">Method</TableHead>
                <TableHead className="text-muted-foreground">Check In</TableHead>
                <TableHead className="text-muted-foreground">Check Out</TableHead>
                <TableHead className="text-muted-foreground">Work Hours</TableHead>
                <TableHead className="text-muted-foreground">Location</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((record) => (
                <TableRow key={record.id} className="border-border hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8 border border-border">
                        <AvatarFallback className="bg-primary/20 text-primary text-xs">
                          {record.employeeName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-card-foreground">{record.employeeName}</div>
                        <div className="text-xs text-muted-foreground">{record.employeeId}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-card-foreground">
                    {new Date(record.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-muted/50 text-muted-foreground border-border">
                      {getMethodIcon(record.method)}
                      <span className="ml-1 capitalize">{record.method}</span>
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-card-foreground">{record.checkIn || "-"}</TableCell>
                  <TableCell className="font-mono text-card-foreground">{record.checkOut || "-"}</TableCell>
                  <TableCell className="font-mono text-card-foreground">{record.workHours}h</TableCell>
                  <TableCell className="text-muted-foreground">
                    {record.location ? (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {record.location.address}
                      </span>
                    ) : (
                      "Office"
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(record.status)}>
                      {record.status.replace("_", " ")}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
