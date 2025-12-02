"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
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
import {
  Plus,
  Receipt,
  Car,
  Heart,
  Utensils,
  Package,
  FileText,
  Calendar,
  DollarSign,
  CheckCircle2,
  XCircle,
  Clock,
  Upload,
} from "lucide-react"

const reimbursements = [
  {
    id: "1",
    employeeId: "EMP004",
    employeeName: "David Kim",
    type: "travel",
    amount: 12500,
    description: "Client site visit - Bangalore",
    receiptUrl: "/receipts/travel-1.pdf",
    submittedAt: "2024-12-01",
    status: "pending",
  },
  {
    id: "2",
    employeeId: "EMP004",
    employeeName: "David Kim",
    type: "food",
    amount: 3500,
    description: "Team lunch - project milestone",
    receiptUrl: "/receipts/food-1.pdf",
    submittedAt: "2024-11-28",
    status: "approved",
    approvedBy: "Emily Rodriguez",
    approvedAt: "2024-11-30",
  },
  {
    id: "3",
    employeeId: "EMP005",
    employeeName: "Priya Sharma",
    type: "medical",
    amount: 8000,
    description: "Annual health checkup",
    receiptUrl: "/receipts/medical-1.pdf",
    submittedAt: "2024-11-25",
    status: "paid",
    approvedBy: "Michael Chen",
    approvedAt: "2024-11-27",
  },
  {
    id: "4",
    employeeId: "EMP006",
    employeeName: "James Wilson",
    type: "equipment",
    amount: 25000,
    description: "Laptop accessories and monitor",
    receiptUrl: "/receipts/equipment-1.pdf",
    submittedAt: "2024-11-20",
    status: "rejected",
    approvedBy: "Sarah Johnson",
    approvedAt: "2024-11-22",
  },
  {
    id: "5",
    employeeId: "EMP003",
    employeeName: "Emily Rodriguez",
    type: "travel",
    amount: 45000,
    description: "Conference attendance - Tech Summit 2024",
    receiptUrl: "/receipts/travel-2.pdf",
    submittedAt: "2024-11-15",
    status: "paid",
    approvedBy: "Sarah Johnson",
    approvedAt: "2024-11-18",
  },
]

const typeIcons: Record<string, typeof Car> = {
  travel: Car,
  medical: Heart,
  food: Utensils,
  equipment: Package,
  other: FileText,
}

const typeColors: Record<string, string> = {
  travel: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  medical: "bg-rose-500/20 text-rose-400 border-rose-500/30",
  food: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  equipment: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  other: "bg-slate-500/20 text-slate-400 border-slate-500/30",
}

const statusColors: Record<string, string> = {
  pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  approved: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  rejected: "bg-destructive/20 text-destructive border-destructive/30",
  paid: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function ReimbursementsPage() {
  const [showNewDialog, setShowNewDialog] = useState(false)

  const pendingAmount = reimbursements.filter((r) => r.status === "pending").reduce((sum, r) => sum + r.amount, 0)

  const approvedAmount = reimbursements
    .filter((r) => r.status === "approved" || r.status === "paid")
    .reduce((sum, r) => sum + r.amount, 0)

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Claims</p>
                <p className="text-2xl font-bold text-foreground">{reimbursements.length}</p>
              </div>
              <Receipt className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Approval</p>
                <p className="text-2xl font-bold text-amber-400">{formatCurrency(pendingAmount)}</p>
              </div>
              <Clock className="w-8 h-8 text-amber-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-2xl font-bold text-emerald-400">{formatCurrency(approvedAmount)}</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
              <DialogTrigger asChild>
                <Button className="w-full h-full flex flex-col gap-2">
                  <Plus className="w-6 h-6" />
                  <span>New Claim</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-foreground">Submit Reimbursement</DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Submit a new expense claim for approval
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Expense Type</label>
                    <Select>
                      <SelectTrigger className="bg-background border-input mt-1">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        <SelectItem value="travel">Travel</SelectItem>
                        <SelectItem value="medical">Medical</SelectItem>
                        <SelectItem value="food">Food & Meals</SelectItem>
                        <SelectItem value="equipment">Equipment</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Amount (INR)</label>
                    <Input type="number" placeholder="0" className="bg-background border-input mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Description</label>
                    <Textarea placeholder="Describe the expense..." className="bg-background border-input mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Receipt</label>
                    <div className="mt-1 border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                      <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG up to 10MB</p>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button
                      variant="outline"
                      className="flex-1 border-border bg-transparent"
                      onClick={() => setShowNewDialog(false)}
                    >
                      Cancel
                    </Button>
                    <Button className="flex-1">Submit Claim</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>

      {/* Claims List */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Reimbursement Claims</CardTitle>
          <CardDescription className="text-muted-foreground">Track and manage expense claims</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="bg-muted mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0 space-y-3">
              {reimbursements.map((claim) => {
                const Icon = typeIcons[claim.type]
                return (
                  <div
                    key={claim.id}
                    className="flex items-center gap-4 p-4 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${typeColors[claim.type].split(" ")[0]}`}
                    >
                      <Icon className={`w-6 h-6 ${typeColors[claim.type].split(" ")[1]}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground">{claim.description}</h3>
                        <Badge className={typeColors[claim.type]}>{claim.type}</Badge>
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                        <span>{claim.employeeName}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(claim.submittedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-foreground">{formatCurrency(claim.amount)}</p>
                      <Badge className={statusColors[claim.status]}>
                        {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="ghost">
                        <FileText className="w-4 h-4" />
                      </Button>
                      {claim.status === "pending" && (
                        <>
                          <Button size="sm" variant="ghost" className="text-emerald-400 hover:text-emerald-300">
                            <CheckCircle2 className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive/80">
                            <XCircle className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
            </TabsContent>

            <TabsContent value="pending" className="mt-0 space-y-3">
              {reimbursements
                .filter((r) => r.status === "pending")
                .map((claim) => {
                  const Icon = typeIcons[claim.type]
                  return (
                    <div
                      key={claim.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-amber-500/30 bg-amber-500/10"
                    >
                      <div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-amber-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{claim.description}</h3>
                        <p className="text-sm text-muted-foreground">{claim.employeeName}</p>
                      </div>
                      <p className="text-lg font-semibold text-foreground">{formatCurrency(claim.amount)}</p>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-destructive text-destructive bg-transparent"
                        >
                          Reject
                        </Button>
                      </div>
                    </div>
                  )
                })}
            </TabsContent>

            <TabsContent value="approved" className="mt-0 space-y-3">
              {reimbursements
                .filter((r) => r.status === "approved")
                .map((claim) => {
                  const Icon = typeIcons[claim.type]
                  return (
                    <div
                      key={claim.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-blue-500/30 bg-blue-500/10"
                    >
                      <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{claim.description}</h3>
                        <p className="text-sm text-muted-foreground">Approved by {claim.approvedBy}</p>
                      </div>
                      <p className="text-lg font-semibold text-foreground">{formatCurrency(claim.amount)}</p>
                      <Button size="sm">
                        <DollarSign className="w-4 h-4 mr-1" />
                        Process Payment
                      </Button>
                    </div>
                  )
                })}
            </TabsContent>

            <TabsContent value="paid" className="mt-0 space-y-3">
              {reimbursements
                .filter((r) => r.status === "paid")
                .map((claim) => {
                  const Icon = typeIcons[claim.type]
                  return (
                    <div
                      key={claim.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10"
                    >
                      <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{claim.description}</h3>
                        <p className="text-sm text-muted-foreground">{claim.employeeName}</p>
                      </div>
                      <p className="text-lg font-semibold text-emerald-400">{formatCurrency(claim.amount)}</p>
                      <Badge className="bg-emerald-500/20 text-emerald-400">Paid</Badge>
                    </div>
                  )
                })}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
