"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Users,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Download,
  Play,
  Lock,
  Calculator,
  CreditCard,
  Banknote,
} from "lucide-react"

// Payroll data for the selected month
const payrollSummary = {
  month: "November",
  year: 2024,
  status: "pending_approval",
  totalEmployees: 8,
  processedCount: 8,
  totalGross: 892000,
  totalDeductions: 156800,
  totalNet: 735200,
  pfContribution: 71360,
  esiContribution: 7128,
  professionalTax: 1600,
  tds: 76712,
}

const payrollBreakdown = [
  {
    id: "EMP001",
    name: "Sarah Johnson",
    department: "Administration",
    gross: 162500,
    deductions: 32500,
    net: 130000,
    status: "approved",
  },
  {
    id: "EMP002",
    name: "Michael Chen",
    department: "Human Resources",
    gross: 103125,
    deductions: 18563,
    net: 84562,
    status: "approved",
  },
  {
    id: "EMP003",
    name: "Emily Rodriguez",
    department: "Engineering",
    gross: 141250,
    deductions: 25425,
    net: 115825,
    status: "pending",
  },
  {
    id: "EMP004",
    name: "David Kim",
    department: "Engineering",
    gross: 119583,
    deductions: 21525,
    net: 98058,
    status: "approved",
  },
  {
    id: "EMP005",
    name: "Priya Sharma",
    department: "Engineering",
    gross: 103125,
    deductions: 18563,
    net: 84562,
    status: "approved",
  },
  {
    id: "EMP006",
    name: "James Wilson",
    department: "Sales",
    gross: 108750,
    deductions: 19575,
    net: 89175,
    status: "pending",
  },
  {
    id: "EMP007",
    name: "Lisa Anderson",
    department: "Finance",
    gross: 114063,
    deductions: 20531,
    net: 93532,
    status: "approved",
  },
  {
    id: "EMP008",
    name: "Robert Martinez",
    department: "Engineering",
    gross: 39604,
    deductions: 7128,
    net: 32476,
    status: "on_leave",
  },
]

const complianceStatus = [
  { name: "PF (ECR)", status: "ready", dueDate: "Dec 15, 2024" },
  { name: "ESIC", status: "ready", dueDate: "Dec 15, 2024" },
  { name: "Professional Tax", status: "pending", dueDate: "Dec 20, 2024" },
  { name: "TDS", status: "pending", dueDate: "Jan 7, 2025" },
]

const costBreakdown = [
  { category: "Basic Salary", amount: 446000, percentage: 50 },
  { category: "HRA", amount: 178400, percentage: 20 },
  { category: "Special Allowance", amount: 133800, percentage: 15 },
  { category: "LTA", amount: 44600, percentage: 5 },
  { category: "Incentives", amount: 89200, percentage: 10 },
]

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function PayrollPage() {
  const [selectedMonth, setSelectedMonth] = useState("november-2024")
  const [showProcessDialog, setShowProcessDialog] = useState(false)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Approved</Badge>
      case "pending":
        return <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">Pending</Badge>
      case "on_leave":
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Pro-rated</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Payroll Management</h1>
          <p className="text-muted-foreground">Process and manage employee salaries</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-48 bg-background border-input">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              <SelectItem value="november-2024">November 2024</SelectItem>
              <SelectItem value="october-2024">October 2024</SelectItem>
              <SelectItem value="september-2024">September 2024</SelectItem>
            </SelectContent>
          </Select>
          <Dialog open={showProcessDialog} onOpenChange={setShowProcessDialog}>
            <DialogTrigger asChild>
              <Button>
                <Play className="w-4 h-4 mr-2" />
                Run Payroll
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">Process Payroll</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Review and confirm payroll processing for {payrollSummary.month} {payrollSummary.year}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/50 border border-border">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Employees</p>
                      <p className="text-xl font-bold text-foreground">{payrollSummary.totalEmployees}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Payout</p>
                      <p className="text-xl font-bold text-primary">{formatCurrency(payrollSummary.totalNet)}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-foreground">Attendance synced and verified</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-foreground">Leave adjustments applied</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-foreground">Tax calculations complete</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span className="text-foreground">2 employees pending approval</span>
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1 border-border bg-transparent"
                    onClick={() => setShowProcessDialog(false)}
                  >
                    Cancel
                  </Button>
                  <Button className="flex-1">
                    <Lock className="w-4 h-4 mr-2" />
                    Lock & Process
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
                <p className="text-sm text-muted-foreground">Gross Payroll</p>
                <p className="text-2xl font-bold text-foreground">{formatCurrency(payrollSummary.totalGross)}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Banknote className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500/20 to-amber-500/5 border-amber-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Deductions</p>
                <p className="text-2xl font-bold text-amber-400">{formatCurrency(payrollSummary.totalDeductions)}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                <Calculator className="w-6 h-6 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border-emerald-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Net Payable</p>
                <p className="text-2xl font-bold text-emerald-400">{formatCurrency(payrollSummary.totalNet)}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-violet-500/20 to-violet-500/5 border-violet-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Employees</p>
                <p className="text-2xl font-bold text-violet-400">{payrollSummary.totalEmployees}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-violet-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payroll Breakdown */}
        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-foreground">Employee Payroll</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Individual salary breakdown for {payrollSummary.month}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="border-border bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Employee</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Department</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Gross</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Deductions</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Net</th>
                    <th className="text-center py-3 px-2 text-sm font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payrollBreakdown.map((record) => (
                    <tr key={record.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-2">
                        <div>
                          <p className="font-medium text-foreground">{record.name}</p>
                          <p className="text-xs text-muted-foreground">{record.id}</p>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-sm text-muted-foreground">{record.department}</td>
                      <td className="py-3 px-2 text-right text-sm text-foreground">{formatCurrency(record.gross)}</td>
                      <td className="py-3 px-2 text-right text-sm text-amber-400">
                        {formatCurrency(record.deductions)}
                      </td>
                      <td className="py-3 px-2 text-right text-sm font-medium text-emerald-400">
                        {formatCurrency(record.net)}
                      </td>
                      <td className="py-3 px-2 text-center">{getStatusBadge(record.status)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-muted/50">
                    <td colSpan={2} className="py-3 px-2 font-semibold text-foreground">
                      Total
                    </td>
                    <td className="py-3 px-2 text-right font-semibold text-foreground">
                      {formatCurrency(payrollSummary.totalGross)}
                    </td>
                    <td className="py-3 px-2 text-right font-semibold text-amber-400">
                      {formatCurrency(payrollSummary.totalDeductions)}
                    </td>
                    <td className="py-3 px-2 text-right font-semibold text-emerald-400">
                      {formatCurrency(payrollSummary.totalNet)}
                    </td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Statutory Compliance */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Statutory Compliance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {complianceStatus.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border"
                >
                  <div>
                    <p className="font-medium text-foreground text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Due: {item.dueDate}</p>
                  </div>
                  <Badge
                    className={
                      item.status === "ready" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                    }
                  >
                    {item.status === "ready" ? "Ready" : "Pending"}
                  </Badge>
                </div>
              ))}
              <Button variant="outline" className="w-full border-border mt-2 bg-transparent">
                <FileText className="w-4 h-4 mr-2" />
                Generate Reports
              </Button>
            </CardContent>
          </Card>

          {/* Cost Breakdown */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Cost Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {costBreakdown.map((item) => (
                <div key={item.category}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">{item.category}</span>
                    <span className="font-medium text-foreground">{formatCurrency(item.amount)}</span>
                  </div>
                  <Progress value={item.percentage} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Deductions Breakdown */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Deductions Summary</CardTitle>
          <CardDescription className="text-muted-foreground">
            Breakdown of statutory and other deductions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-muted/30 border border-border text-center">
              <p className="text-2xl font-bold text-foreground">{formatCurrency(payrollSummary.pfContribution)}</p>
              <p className="text-sm text-muted-foreground mt-1">PF Contribution</p>
              <p className="text-xs text-primary">Employee + Employer</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 border border-border text-center">
              <p className="text-2xl font-bold text-foreground">{formatCurrency(payrollSummary.esiContribution)}</p>
              <p className="text-sm text-muted-foreground mt-1">ESI Contribution</p>
              <p className="text-xs text-primary">Employee + Employer</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 border border-border text-center">
              <p className="text-2xl font-bold text-foreground">{formatCurrency(payrollSummary.professionalTax)}</p>
              <p className="text-sm text-muted-foreground mt-1">Professional Tax</p>
              <p className="text-xs text-muted-foreground">State-wise</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 border border-border text-center">
              <p className="text-2xl font-bold text-foreground">{formatCurrency(payrollSummary.tds)}</p>
              <p className="text-sm text-muted-foreground mt-1">TDS Deducted</p>
              <p className="text-xs text-muted-foreground">Income Tax</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
