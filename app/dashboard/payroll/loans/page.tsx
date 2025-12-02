"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Wallet, TrendingDown, Clock, CheckCircle2, XCircle, Calculator, History } from "lucide-react"

const loans = [
  {
    id: "LN001",
    employeeId: "EMP004",
    employeeName: "David Kim",
    type: "Personal Loan",
    principalAmount: 100000,
    outstandingBalance: 75000,
    monthlyDeduction: 8333,
    tenure: 12,
    remainingMonths: 9,
    interestRate: 0,
    startDate: "2024-06-01",
    status: "active",
  },
  {
    id: "LN002",
    employeeId: "EMP005",
    employeeName: "Priya Sharma",
    type: "Emergency Advance",
    principalAmount: 25000,
    outstandingBalance: 12500,
    monthlyDeduction: 6250,
    tenure: 4,
    remainingMonths: 2,
    interestRate: 0,
    startDate: "2024-10-01",
    status: "active",
  },
  {
    id: "LN003",
    employeeId: "EMP006",
    employeeName: "James Wilson",
    type: "Salary Advance",
    principalAmount: 50000,
    outstandingBalance: 0,
    monthlyDeduction: 25000,
    tenure: 2,
    remainingMonths: 0,
    interestRate: 0,
    startDate: "2024-08-01",
    status: "closed",
  },
]

const advances = [
  {
    id: "ADV001",
    employeeId: "EMP003",
    employeeName: "Emily Rodriguez",
    amount: 30000,
    requestDate: "2024-12-01",
    reason: "Medical emergency",
    status: "pending",
    approver: "Sarah Johnson",
  },
  {
    id: "ADV002",
    employeeId: "EMP007",
    employeeName: "Lisa Anderson",
    amount: 15000,
    requestDate: "2024-11-28",
    reason: "Travel expenses",
    status: "approved",
    approver: "Sarah Johnson",
    approvedDate: "2024-11-29",
    deductionMonth: "December 2024",
  },
  {
    id: "ADV003",
    employeeId: "EMP008",
    employeeName: "Robert Martinez",
    amount: 20000,
    requestDate: "2024-11-20",
    reason: "Personal emergency",
    status: "rejected",
    approver: "Sarah Johnson",
    rejectedReason: "Insufficient working tenure",
  },
]

const loanHistory = [
  { date: "Dec 1, 2024", employee: "David Kim", type: "Loan Deduction", amount: 8333, loanId: "LN001" },
  { date: "Dec 1, 2024", employee: "Priya Sharma", type: "Advance Deduction", amount: 6250, loanId: "LN002" },
  { date: "Nov 29, 2024", employee: "Lisa Anderson", type: "Advance Disbursed", amount: 15000, loanId: "ADV002" },
  { date: "Nov 1, 2024", employee: "David Kim", type: "Loan Deduction", amount: 8333, loanId: "LN001" },
  { date: "Nov 1, 2024", employee: "Priya Sharma", type: "Advance Deduction", amount: 6250, loanId: "LN002" },
]

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function LoansPage() {
  const [showNewLoanDialog, setShowNewLoanDialog] = useState(false)
  const [showAdvanceDialog, setShowAdvanceDialog] = useState(false)

  const totalOutstanding = loans.filter((l) => l.status === "active").reduce((sum, l) => sum + l.outstandingBalance, 0)

  const monthlyDeductions = loans.filter((l) => l.status === "active").reduce((sum, l) => sum + l.monthlyDeduction, 0)

  const pendingAdvances = advances.filter((a) => a.status === "pending")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Active</Badge>
      case "closed":
        return <Badge className="bg-muted text-muted-foreground border-border">Closed</Badge>
      case "pending":
        return <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">Pending</Badge>
      case "approved":
        return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Rejected</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Loans & Advances</h1>
          <p className="text-muted-foreground">Manage employee loans and salary advances</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showAdvanceDialog} onOpenChange={setShowAdvanceDialog}>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-border bg-transparent">
                <Wallet className="w-4 h-4 mr-2" />
                Request Advance
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">Request Salary Advance</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Submit a salary advance request for approval
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Employee</Label>
                  <Select>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="emp003">Emily Rodriguez</SelectItem>
                      <SelectItem value="emp004">David Kim</SelectItem>
                      <SelectItem value="emp007">Lisa Anderson</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Amount</Label>
                  <Input type="number" placeholder="Enter amount" className="bg-background border-input" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Reason</Label>
                  <Textarea placeholder="Provide reason for advance request" className="bg-background border-input" />
                </div>
                <div className="flex gap-2 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1 border-border bg-transparent"
                    onClick={() => setShowAdvanceDialog(false)}
                  >
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={() => setShowAdvanceDialog(false)}>
                    Submit Request
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={showNewLoanDialog} onOpenChange={setShowNewLoanDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Loan
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">Create New Loan</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Set up a new employee loan with repayment schedule
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Employee</Label>
                  <Select>
                    <SelectTrigger className="bg-background border-input">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="emp003">Emily Rodriguez</SelectItem>
                      <SelectItem value="emp007">Lisa Anderson</SelectItem>
                      <SelectItem value="emp008">Robert Martinez</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">Loan Type</Label>
                    <Select>
                      <SelectTrigger className="bg-background border-input">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        <SelectItem value="personal">Personal Loan</SelectItem>
                        <SelectItem value="emergency">Emergency Advance</SelectItem>
                        <SelectItem value="salary">Salary Advance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Principal Amount</Label>
                    <Input type="number" placeholder="Amount" className="bg-background border-input" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">Tenure (Months)</Label>
                    <Input type="number" placeholder="12" className="bg-background border-input" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Interest Rate (%)</Label>
                    <Input type="number" placeholder="0" className="bg-background border-input" />
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Calculator className="w-4 h-4 text-primary" />
                    <span className="font-medium text-foreground">EMI Calculator</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Monthly deduction will be calculated automatically based on principal and tenure.
                  </p>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1 border-border bg-transparent"
                    onClick={() => setShowNewLoanDialog(false)}
                  >
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={() => setShowNewLoanDialog(false)}>
                    Create Loan
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Outstanding</p>
                <p className="text-2xl font-bold text-foreground">{formatCurrency(totalOutstanding)}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500/20 to-amber-500/5 border-amber-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Deductions</p>
                <p className="text-2xl font-bold text-amber-400">{formatCurrency(monthlyDeductions)}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border-emerald-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Loans</p>
                <p className="text-2xl font-bold text-emerald-400">
                  {loans.filter((l) => l.status === "active").length}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-violet-500/20 to-violet-500/5 border-violet-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Requests</p>
                <p className="text-2xl font-bold text-violet-400">{pendingAdvances.length}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-violet-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="loans" className="space-y-4">
        <TabsList className="bg-muted/50 border border-border">
          <TabsTrigger value="loans">Active Loans</TabsTrigger>
          <TabsTrigger value="advances">Advance Requests</TabsTrigger>
          <TabsTrigger value="history">Transaction History</TabsTrigger>
        </TabsList>

        <TabsContent value="loans">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Employee Loans</CardTitle>
              <CardDescription className="text-muted-foreground">
                Track and manage employee loan repayments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {loans.map((loan) => (
                  <div key={loan.id} className="p-4 rounded-lg bg-muted/30 border border-border">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground">{loan.employeeName}</h3>
                          {getStatusBadge(loan.status)}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {loan.type} • {loan.id}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-foreground">{formatCurrency(loan.principalAmount)}</p>
                        <p className="text-xs text-muted-foreground">Principal Amount</p>
                      </div>
                    </div>

                    {loan.status === "active" && (
                      <>
                        <div className="mb-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Repayment Progress</span>
                            <span className="text-foreground">
                              {formatCurrency(loan.principalAmount - loan.outstandingBalance)} /{" "}
                              {formatCurrency(loan.principalAmount)}
                            </span>
                          </div>
                          <Progress
                            value={((loan.principalAmount - loan.outstandingBalance) / loan.principalAmount) * 100}
                            className="h-2"
                          />
                        </div>

                        <div className="grid grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Outstanding</p>
                            <p className="font-medium text-amber-400">{formatCurrency(loan.outstandingBalance)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Monthly EMI</p>
                            <p className="font-medium text-foreground">{formatCurrency(loan.monthlyDeduction)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Remaining</p>
                            <p className="font-medium text-foreground">{loan.remainingMonths} months</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Start Date</p>
                            <p className="font-medium text-foreground">{loan.startDate}</p>
                          </div>
                        </div>
                      </>
                    )}

                    {loan.status === "closed" && (
                      <div className="flex items-center gap-2 text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-sm">Fully repaid</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advances">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Advance Requests</CardTitle>
              <CardDescription className="text-muted-foreground">
                Review and approve salary advance requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead className="text-muted-foreground">Employee</TableHead>
                    <TableHead className="text-muted-foreground">Amount</TableHead>
                    <TableHead className="text-muted-foreground">Reason</TableHead>
                    <TableHead className="text-muted-foreground">Date</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {advances.map((advance) => (
                    <TableRow key={advance.id} className="border-border">
                      <TableCell>
                        <div>
                          <p className="font-medium text-foreground">{advance.employeeName}</p>
                          <p className="text-xs text-muted-foreground">{advance.employeeId}</p>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-foreground">{formatCurrency(advance.amount)}</TableCell>
                      <TableCell className="text-muted-foreground max-w-[200px] truncate">{advance.reason}</TableCell>
                      <TableCell className="text-muted-foreground">{advance.requestDate}</TableCell>
                      <TableCell>{getStatusBadge(advance.status)}</TableCell>
                      <TableCell className="text-right">
                        {advance.status === "pending" ? (
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="outline" className="h-8 border-border bg-transparent">
                              <XCircle className="w-4 h-4 mr-1 text-red-400" />
                              Reject
                            </Button>
                            <Button size="sm" className="h-8">
                              <CheckCircle2 className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                          </div>
                        ) : (
                          <span className="text-sm text-muted-foreground">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <History className="w-5 h-5" />
                Transaction History
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Complete history of loan disbursements and deductions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-border">
                    <TableHead className="text-muted-foreground">Date</TableHead>
                    <TableHead className="text-muted-foreground">Employee</TableHead>
                    <TableHead className="text-muted-foreground">Type</TableHead>
                    <TableHead className="text-muted-foreground">Reference</TableHead>
                    <TableHead className="text-muted-foreground text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loanHistory.map((item, idx) => (
                    <TableRow key={idx} className="border-border">
                      <TableCell className="text-muted-foreground">{item.date}</TableCell>
                      <TableCell className="font-medium text-foreground">{item.employee}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            item.type.includes("Disbursed")
                              ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                              : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                          }
                        >
                          {item.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{item.loanId}</TableCell>
                      <TableCell
                        className={`text-right font-medium ${
                          item.type.includes("Disbursed") ? "text-amber-400" : "text-emerald-400"
                        }`}
                      >
                        {item.type.includes("Disbursed") ? "-" : "+"}
                        {formatCurrency(item.amount)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
