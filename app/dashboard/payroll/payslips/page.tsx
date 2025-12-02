"use client"

import { useState } from "react"
import { employees } from "@/lib/dummy-data"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Search, Download, Eye, Calendar, Building2, Mail, Printer } from "lucide-react"

// Generate payslips for multiple months
const generatePayslip = (emp: (typeof employees)[0], month: string, year: number) => {
  const basic = Math.round(emp.salary * 0.5)
  const hra = Math.round(emp.salary * 0.2)
  const lta = Math.round(emp.salary * 0.05)
  const special = Math.round(emp.salary * 0.15)
  const gross = basic + hra + lta + special
  const pf = Math.round(basic * 0.12)
  const esi = Math.round(gross * 0.0075)
  const pt = 200
  const tds = Math.round(gross * 0.1)
  const totalDeductions = pf + esi + pt + tds
  const net = gross - totalDeductions

  return {
    id: `${emp.employeeId}-${month}-${year}`,
    employeeId: emp.employeeId,
    employeeName: emp.name,
    department: emp.department,
    designation: emp.designation,
    month,
    year,
    earnings: {
      basic,
      hra,
      lta,
      specialAllowance: special,
      overtime: 0,
      incentives: 0,
    },
    deductions: {
      pf,
      esi,
      professionalTax: pt,
      tds,
      lop: 0,
    },
    grossSalary: gross,
    totalDeductions,
    netSalary: net,
    paymentDate: `${year}-${month === "November" ? "11" : month === "October" ? "10" : "09"}-28`,
    status: "paid",
    bankAccount: emp.bankAccount,
    panNumber: emp.panNumber,
  }
}

const months = ["November", "October", "September"]
const allPayslips = employees.flatMap((emp) => months.map((month) => generatePayslip(emp, month, 2024)))

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function PayslipsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMonth, setSelectedMonth] = useState("November")
  const [selectedPayslip, setSelectedPayslip] = useState<ReturnType<typeof generatePayslip> | null>(null)

  const filteredPayslips = allPayslips.filter((p) => {
    const matchesSearch =
      p.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.employeeId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesMonth = p.month === selectedMonth
    return matchesSearch && matchesMonth
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background border-input"
              />
            </div>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-48 bg-background border-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="November">November 2024</SelectItem>
                <SelectItem value="October">October 2024</SelectItem>
                <SelectItem value="September">September 2024</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="border-border bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Download All
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Payslips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPayslips.map((payslip) => (
          <Card key={payslip.id} className="bg-card border-border hover:border-primary/50 transition-colors">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-foreground">{payslip.employeeName}</h3>
                  <p className="text-sm text-muted-foreground">
                    {payslip.employeeId} • {payslip.department}
                  </p>
                </div>
                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Paid</Badge>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Gross Salary</span>
                  <span className="text-foreground">{formatCurrency(payslip.grossSalary)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Deductions</span>
                  <span className="text-amber-400">-{formatCurrency(payslip.totalDeductions)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold pt-2 border-t border-border">
                  <span className="text-foreground">Net Salary</span>
                  <span className="text-emerald-400">{formatCurrency(payslip.netSalary)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                <Calendar className="w-3 h-3" />
                Paid on {new Date(payslip.paymentDate).toLocaleDateString()}
              </div>

              <div className="flex gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-border bg-transparent"
                      onClick={() => setSelectedPayslip(payslip)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl bg-card border-border">
                    <PayslipView payslip={payslip} />
                  </DialogContent>
                </Dialog>
                <Button size="sm" className="flex-1">
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function PayslipView({ payslip }: { payslip: ReturnType<typeof generatePayslip> }) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-foreground">
          Payslip - {payslip.month} {payslip.year}
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-6">
        {/* Company Header */}
        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">ACME CORP</h3>
              <p className="text-xs text-muted-foreground">123 Business Park, San Francisco, CA 94105</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Pay Period</p>
            <p className="font-semibold text-foreground">
              {payslip.month} {payslip.year}
            </p>
          </div>
        </div>

        {/* Employee Info */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-muted/30 border border-border">
          <div>
            <p className="text-xs text-muted-foreground">Employee Name</p>
            <p className="font-medium text-foreground">{payslip.employeeName}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Employee ID</p>
            <p className="font-medium text-foreground">{payslip.employeeId}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Department</p>
            <p className="font-medium text-foreground">{payslip.department}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Designation</p>
            <p className="font-medium text-foreground">{payslip.designation}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Bank Account</p>
            <p className="font-medium text-foreground">{payslip.bankAccount}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">PAN Number</p>
            <p className="font-medium text-foreground">{payslip.panNumber}</p>
          </div>
        </div>

        {/* Earnings & Deductions */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <h4 className="font-semibold text-emerald-400 mb-3">Earnings</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Basic Salary</span>
                <span className="text-foreground">{formatCurrency(payslip.earnings.basic)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">HRA</span>
                <span className="text-foreground">{formatCurrency(payslip.earnings.hra)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">LTA</span>
                <span className="text-foreground">{formatCurrency(payslip.earnings.lta)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Special Allowance</span>
                <span className="text-foreground">{formatCurrency(payslip.earnings.specialAllowance)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-emerald-500/30 font-semibold">
                <span className="text-foreground">Total Earnings</span>
                <span className="text-emerald-400">{formatCurrency(payslip.grossSalary)}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <h4 className="font-semibold text-amber-400 mb-3">Deductions</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Provident Fund</span>
                <span className="text-foreground">{formatCurrency(payslip.deductions.pf)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">ESI</span>
                <span className="text-foreground">{formatCurrency(payslip.deductions.esi)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Professional Tax</span>
                <span className="text-foreground">{formatCurrency(payslip.deductions.professionalTax)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">TDS</span>
                <span className="text-foreground">{formatCurrency(payslip.deductions.tds)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-amber-500/30 font-semibold">
                <span className="text-foreground">Total Deductions</span>
                <span className="text-amber-400">{formatCurrency(payslip.totalDeductions)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Net Salary */}
        <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 text-center">
          <p className="text-sm text-muted-foreground">Net Salary Credited</p>
          <p className="text-3xl font-bold text-primary">{formatCurrency(payslip.netSalary)}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Credited on {new Date(payslip.paymentDate).toLocaleDateString()}
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2">
          <Button variant="outline" className="border-border bg-transparent">
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" className="border-border bg-transparent">
            <Mail className="w-4 h-4 mr-2" />
            Email
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </div>
    </>
  )
}
