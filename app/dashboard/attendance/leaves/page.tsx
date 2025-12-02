"use client"

import { useState } from "react"
import { leaveRequests } from "@/lib/dummy-data"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Plus, CheckCircle2, XCircle, Clock, Palmtree, Briefcase, Heart, Baby } from "lucide-react"

const leaveBalance = [
  { type: "Earned Leave", total: 21, used: 5, balance: 16, icon: Palmtree, color: "text-primary" },
  { type: "Sick Leave", total: 12, used: 3, balance: 9, icon: Heart, color: "text-destructive" },
  { type: "Casual Leave", total: 6, used: 2, balance: 4, icon: Calendar, color: "text-chart-2" },
  { type: "Work From Home", total: 24, used: 8, balance: 16, icon: Briefcase, color: "text-chart-3" },
]

export default function LeavesPage() {
  const { user } = useAuth()
  const [showApplyDialog, setShowApplyDialog] = useState(false)

  const isAdmin = user?.role === "super_admin" || user?.role === "hr_admin"
  const isManager = user?.role === "manager"

  const myLeaves = leaveRequests.filter((l) => l.employeeId === "EMP004")
  const pendingApprovals = leaveRequests.filter((l) => l.status === "pending")

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle2 className="w-4 h-4 text-success" />
      case "rejected":
        return <XCircle className="w-4 h-4 text-destructive" />
      case "pending":
        return <Clock className="w-4 h-4 text-warning" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-success/10 text-success border-success/30"
      case "rejected":
        return "bg-destructive/10 text-destructive border-destructive/30"
      case "pending":
        return "bg-warning/10 text-warning border-warning/30"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const getLeaveTypeIcon = (type: string) => {
    switch (type) {
      case "sick":
        return <Heart className="w-4 h-4" />
      case "earned":
        return <Palmtree className="w-4 h-4" />
      case "casual":
        return <Calendar className="w-4 h-4" />
      case "maternity":
      case "paternity":
        return <Baby className="w-4 h-4" />
      default:
        return <Calendar className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Leave Management</h1>
          <p className="text-muted-foreground">Track and manage leave requests</p>
        </div>
        <Dialog open={showApplyDialog} onOpenChange={setShowApplyDialog}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Apply Leave
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">Apply for Leave</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Submit a new leave request for approval
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label className="text-foreground">Leave Type</Label>
                <Select>
                  <SelectTrigger className="bg-input border-border text-foreground">
                    <SelectValue placeholder="Select leave type" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="earned">Earned Leave</SelectItem>
                    <SelectItem value="sick">Sick Leave</SelectItem>
                    <SelectItem value="casual">Casual Leave</SelectItem>
                    <SelectItem value="wfh">Work From Home</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Start Date</Label>
                  <Input type="date" className="bg-input border-border text-foreground" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">End Date</Label>
                  <Input type="date" className="bg-input border-border text-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Reason</Label>
                <Textarea
                  placeholder="Please provide a reason for your leave request..."
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  className="flex-1 border-border text-foreground bg-transparent"
                  onClick={() => setShowApplyDialog(false)}
                >
                  Cancel
                </Button>
                <Button className="flex-1 bg-primary text-primary-foreground" onClick={() => setShowApplyDialog(false)}>
                  Submit Request
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Leave Balance Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {leaveBalance.map((leave) => {
          const Icon = leave.icon
          const percentage = (leave.used / leave.total) * 100
          return (
            <Card key={leave.type} className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`w-5 h-5 ${leave.color}`} />
                  <Badge variant="outline" className="bg-muted/50 text-muted-foreground border-border text-xs">
                    {leave.used}/{leave.total}
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-card-foreground">{leave.balance}</div>
                <div className="text-sm text-muted-foreground">{leave.type}</div>
                <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${100 - percentage}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Tabs defaultValue="my-leaves" className="space-y-4">
        <TabsList className="bg-muted border border-border">
          <TabsTrigger
            value="my-leaves"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            My Leaves
          </TabsTrigger>
          {(isAdmin || isManager) && (
            <TabsTrigger
              value="approvals"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Pending Approvals
              {pendingApprovals.length > 0 && (
                <Badge className="ml-2 bg-warning text-warning-foreground">{pendingApprovals.length}</Badge>
              )}
            </TabsTrigger>
          )}
          {isAdmin && (
            <TabsTrigger
              value="all"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              All Requests
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="my-leaves" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">My Leave Requests</CardTitle>
              <CardDescription>Your leave application history</CardDescription>
            </CardHeader>
            <CardContent>
              {myLeaves.length > 0 ? (
                <div className="space-y-4">
                  {myLeaves.map((leave) => (
                    <div
                      key={leave.id}
                      className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-xl">{getLeaveTypeIcon(leave.type)}</div>
                        <div>
                          <div className="font-medium text-card-foreground capitalize">{leave.type} Leave</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(leave.startDate).toLocaleDateString()} -{" "}
                            {new Date(leave.endDate).toLocaleDateString()} ({leave.days} days)
                          </div>
                          <div className="text-sm text-muted-foreground mt-1">{leave.reason}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right text-sm text-muted-foreground">
                          Applied: {new Date(leave.appliedOn).toLocaleDateString()}
                        </div>
                        <Badge variant="outline" className={getStatusColor(leave.status)}>
                          {getStatusIcon(leave.status)}
                          <span className="ml-1 capitalize">{leave.status}</span>
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No leave requests found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {(isAdmin || isManager) && (
          <TabsContent value="approvals" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Pending Approvals</CardTitle>
                <CardDescription>Leave requests awaiting your approval</CardDescription>
              </CardHeader>
              <CardContent>
                {pendingApprovals.length > 0 ? (
                  <div className="space-y-4">
                    {pendingApprovals.map((leave) => (
                      <div key={leave.id} className="p-4 bg-muted/30 rounded-lg border border-border">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <Avatar className="w-10 h-10 border border-border">
                              <AvatarFallback className="bg-primary/20 text-primary">
                                {leave.employeeName
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-card-foreground">{leave.employeeName}</div>
                              <div className="text-sm text-muted-foreground capitalize">{leave.type} Leave</div>
                            </div>
                          </div>
                          <Badge variant="outline" className={getStatusColor(leave.status)}>
                            <Clock className="w-3 h-3 mr-1" />
                            Pending
                          </Badge>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div className="p-3 bg-muted/50 rounded-lg">
                            <div className="text-xs text-muted-foreground">Duration</div>
                            <div className="font-medium text-card-foreground">{leave.days} days</div>
                          </div>
                          <div className="p-3 bg-muted/50 rounded-lg">
                            <div className="text-xs text-muted-foreground">From</div>
                            <div className="font-medium text-card-foreground">
                              {new Date(leave.startDate).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="p-3 bg-muted/50 rounded-lg">
                            <div className="text-xs text-muted-foreground">To</div>
                            <div className="font-medium text-card-foreground">
                              {new Date(leave.endDate).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        <div className="p-3 bg-muted/50 rounded-lg mb-4">
                          <div className="text-xs text-muted-foreground mb-1">Reason</div>
                          <div className="text-sm text-card-foreground">{leave.reason}</div>
                        </div>

                        <div className="flex gap-3">
                          <Button className="flex-1 bg-success hover:bg-success/90 text-success-foreground">
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button
                            variant="outline"
                            className="flex-1 border-destructive text-destructive hover:bg-destructive/10 bg-transparent"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No pending approvals</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {isAdmin && (
          <TabsContent value="all" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">All Leave Requests</CardTitle>
                <CardDescription>Complete leave request history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaveRequests.map((leave) => (
                    <div
                      key={leave.id}
                      className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="w-10 h-10 border border-border">
                          <AvatarFallback className="bg-primary/20 text-primary">
                            {leave.employeeName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-card-foreground">{leave.employeeName}</div>
                          <div className="text-sm text-muted-foreground capitalize">
                            {leave.type} Leave • {leave.days} days
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-sm text-muted-foreground">
                          {new Date(leave.startDate).toLocaleDateString()} -{" "}
                          {new Date(leave.endDate).toLocaleDateString()}
                        </div>
                        <Badge variant="outline" className={getStatusColor(leave.status)}>
                          {getStatusIcon(leave.status)}
                          <span className="ml-1 capitalize">{leave.status}</span>
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
