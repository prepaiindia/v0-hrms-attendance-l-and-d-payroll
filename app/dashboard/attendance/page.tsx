"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { attendanceRecords, dashboardStats } from "@/lib/dummy-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Clock,
  MapPin,
  Camera,
  Fingerprint,
  UserCheck,
  UserX,
  Timer,
  TrendingUp,
  Play,
  Square,
  AlertTriangle,
  Wifi,
  WifiOff,
} from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function AttendancePage() {
  const { user } = useAuth()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isClockedIn, setIsClockedIn] = useState(false)
  const [clockInTime, setClockInTime] = useState<Date | null>(null)
  const [showClockDialog, setShowClockDialog] = useState(false)
  const [clockMethod, setClockMethod] = useState<"biometric" | "face" | "geo" | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const isAdmin = user?.role === "super_admin" || user?.role === "hr_admin"

  const todayAttendance = attendanceRecords.filter((r) => r.date === "2024-12-02")
  const presentCount = todayAttendance.filter((r) => r.status === "present").length
  const lateCount = todayAttendance.filter((r) => r.status === "late").length
  const absentCount = dashboardStats.activeEmployees - presentCount - lateCount

  const handleClockAction = async (method: "biometric" | "face" | "geo") => {
    setClockMethod(method)
    setIsProcessing(true)

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    if (!isClockedIn) {
      setIsClockedIn(true)
      setClockInTime(new Date())
    } else {
      setIsClockedIn(false)
      setClockInTime(null)
    }

    setIsProcessing(false)
    setShowClockDialog(false)
  }

  const getWorkHours = () => {
    if (!clockInTime) return "0h 0m"
    const diff = currentTime.getTime() - clockInTime.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Attendance</h1>
          <p className="text-muted-foreground">Track time and manage attendance</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-primary font-mono">
            {currentTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
          </div>
          <div className="text-sm text-muted-foreground">
            {currentTime.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
      </div>

      {/* Clock In/Out Card */}
      <Card className="bg-gradient-to-br from-card to-muted/20 border-border overflow-hidden">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className={`p-6 rounded-2xl ${isClockedIn ? "bg-success/20" : "bg-muted"}`}>
                {isClockedIn ? (
                  <Timer className="w-12 h-12 text-success" />
                ) : (
                  <Clock className="w-12 h-12 text-muted-foreground" />
                )}
              </div>
              <div>
                <h2 className="text-xl font-bold text-card-foreground">
                  {isClockedIn ? "You are clocked in" : "You are not clocked in"}
                </h2>
                {isClockedIn && clockInTime && (
                  <div className="mt-2 space-y-1">
                    <p className="text-muted-foreground">
                      Started at {clockInTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                    </p>
                    <p className="text-2xl font-bold text-primary font-mono">{getWorkHours()}</p>
                  </div>
                )}
              </div>
            </div>

            <Button
              size="lg"
              onClick={() => setShowClockDialog(true)}
              className={`px-8 py-6 text-lg ${
                isClockedIn
                  ? "bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                  : "bg-primary hover:bg-primary/90 text-primary-foreground"
              }`}
            >
              {isClockedIn ? (
                <>
                  <Square className="w-5 h-5 mr-2" />
                  Clock Out
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 mr-2" />
                  Clock In
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Today's Stats - Admin View */}
      {isAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Present Today</p>
                  <p className="text-3xl font-bold text-success">{presentCount}</p>
                </div>
                <div className="p-3 bg-success/10 rounded-xl">
                  <UserCheck className="w-6 h-6 text-success" />
                </div>
              </div>
              <Progress value={(presentCount / dashboardStats.activeEmployees) * 100} className="mt-3 h-2" />
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Late Arrivals</p>
                  <p className="text-3xl font-bold text-warning">{lateCount}</p>
                </div>
                <div className="p-3 bg-warning/10 rounded-xl">
                  <AlertTriangle className="w-6 h-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Absent</p>
                  <p className="text-3xl font-bold text-destructive">{absentCount}</p>
                </div>
                <div className="p-3 bg-destructive/10 rounded-xl">
                  <UserX className="w-6 h-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Work Hours</p>
                  <p className="text-3xl font-bold text-primary">8.5h</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Attendance Methods */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Attendance Methods</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <AttendanceMethodCard
            icon={Fingerprint}
            title="Biometric"
            description="Fingerprint scanner"
            status="online"
            devices={3}
          />
          <AttendanceMethodCard
            icon={Camera}
            title="Face Recognition"
            description="AI-powered liveness check"
            status="online"
            accuracy="99.2%"
          />
          <AttendanceMethodCard
            icon={MapPin}
            title="Geo-Tracking"
            description="Location-based tracking"
            status="online"
            coverage="5 zones"
          />
          <AttendanceMethodCard
            icon={MapPin}
            title="Geo-Fencing"
            description="Office boundary check"
            status="online"
            radius="100m"
          />
        </div>
      </div>

      {/* Recent Attendance */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Today's Attendance Log</CardTitle>
          <CardDescription>Real-time attendance tracking</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {todayAttendance.map((record) => (
              <div
                key={record.id}
                className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="w-10 h-10 border border-border">
                    <AvatarFallback className="bg-primary/20 text-primary">
                      {record.employeeName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-card-foreground">{record.employeeName}</div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Badge variant="outline" className="text-xs bg-muted border-border">
                        {record.method}
                      </Badge>
                      {record.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {record.location.address}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Check In</div>
                    <div className="font-medium text-card-foreground">{record.checkIn || "-"}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Check Out</div>
                    <div className="font-medium text-card-foreground">{record.checkOut || "-"}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Hours</div>
                    <div className="font-medium text-card-foreground">{record.workHours}h</div>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      record.status === "present"
                        ? "bg-success/10 text-success border-success/30"
                        : record.status === "late"
                          ? "bg-warning/10 text-warning border-warning/30"
                          : record.status === "on_leave"
                            ? "bg-primary/10 text-primary border-primary/30"
                            : "bg-destructive/10 text-destructive border-destructive/30"
                    }
                  >
                    {record.status.replace("_", " ")}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Clock Dialog */}
      <Dialog open={showClockDialog} onOpenChange={setShowClockDialog}>
        <DialogContent className="max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">{isClockedIn ? "Clock Out" : "Clock In"}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Choose your preferred attendance method
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 mt-4">
            <ClockMethodButton
              icon={Fingerprint}
              title="Biometric"
              description="Use fingerprint scanner"
              onClick={() => handleClockAction("biometric")}
              isProcessing={isProcessing && clockMethod === "biometric"}
            />
            <ClockMethodButton
              icon={Camera}
              title="Face Recognition"
              description="AI-powered facial verification"
              onClick={() => handleClockAction("face")}
              isProcessing={isProcessing && clockMethod === "face"}
            />
            <ClockMethodButton
              icon={MapPin}
              title="Geo-Location"
              description="GPS-based check-in"
              onClick={() => handleClockAction("geo")}
              isProcessing={isProcessing && clockMethod === "geo"}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function AttendanceMethodCard({
  icon: Icon,
  title,
  description,
  status,
  devices,
  accuracy,
  coverage,
  radius,
}: {
  icon: React.ElementType
  title: string
  description: string
  status: "online" | "offline"
  devices?: number
  accuracy?: string
  coverage?: string
  radius?: string
}) {
  return (
    <Card className="bg-card border-border hover:border-primary/30 transition-colors">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-primary/10 rounded-xl">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <Badge
            variant="outline"
            className={
              status === "online"
                ? "bg-success/10 text-success border-success/30"
                : "bg-destructive/10 text-destructive border-destructive/30"
            }
          >
            {status === "online" ? <Wifi className="w-3 h-3 mr-1" /> : <WifiOff className="w-3 h-3 mr-1" />}
            {status}
          </Badge>
        </div>
        <h3 className="font-semibold text-card-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
        <div className="text-xs text-muted-foreground">
          {devices && `${devices} devices connected`}
          {accuracy && `${accuracy} accuracy`}
          {coverage && `${coverage} active`}
          {radius && `${radius} radius`}
        </div>
      </CardContent>
    </Card>
  )
}

function ClockMethodButton({
  icon: Icon,
  title,
  description,
  onClick,
  isProcessing,
}: {
  icon: React.ElementType
  title: string
  description: string
  onClick: () => void
  isProcessing: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={isProcessing}
      className="w-full p-4 bg-muted/30 hover:bg-muted/50 border border-border rounded-xl flex items-center gap-4 transition-colors disabled:opacity-50"
    >
      <div className="p-3 bg-primary/10 rounded-lg">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div className="text-left flex-1">
        <div className="font-medium text-foreground">{title}</div>
        <div className="text-sm text-muted-foreground">{description}</div>
      </div>
      {isProcessing && (
        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      )}
    </button>
  )
}
