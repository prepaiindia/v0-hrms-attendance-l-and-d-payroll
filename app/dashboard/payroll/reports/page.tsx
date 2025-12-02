"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Download,
  FileSpreadsheet,
  FileText,
  BarChart3,
  TrendingUp,
  Printer,
  Mail,
  DollarSign,
  Users,
  Building2,
} from "lucide-react"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const monthlyPayrollData = [
  { month: "Jul", gross: 780000, net: 640000, deductions: 140000 },
  { month: "Aug", gross: 805000, net: 660000, deductions: 145000 },
  { month: "Sep", gross: 820000, net: 672000, deductions: 148000 },
  { month: "Oct", gross: 850000, net: 697000, deductions: 153000 },
  { month: "Nov", gross: 892000, net: 735200, deductions: 156800 },
  { month: "Dec", gross: 910000, net: 748000, deductions: 162000 },
]

const departmentCosts = [
  { department: "Engineering", cost: 425000, employees: 4, percentage: 47.6 },
  { department: "Administration", cost: 162500, employees: 1, percentage: 18.2 },
  { department: "Finance", cost: 114063, employees: 1, percentage: 12.8 },
  { department: "Sales", cost: 108750, employees: 1, percentage: 12.2 },
  { department: "Human Resources", cost: 103125, employees: 1, percentage: 11.6 },
]

const departmentPieData = departmentCosts.map((d) => ({
  name: d.department,
  value: d.cost,
}))

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"]

const salaryRegister = [
  {
    empId: "EMP001",
    name: "Sarah Johnson",
    department: "Administration",
    basic: 75000,
    hra: 30000,
    other: 57500,
    gross: 162500,
    pf: 9000,
    tax: 18000,
    net: 130000,
  },
  {
    empId: "EMP002",
    name: "Michael Chen",
    department: "Human Resources",
    basic: 47500,
    hra: 19000,
    other: 36625,
    gross: 103125,
    pf: 5700,
    tax: 10000,
    net: 84562,
  },
  {
    empId: "EMP003",
    name: "Emily Rodriguez",
    department: "Engineering",
    basic: 65000,
    hra: 26000,
    other: 50250,
    gross: 141250,
    pf: 7800,
    tax: 15000,
    net: 115825,
  },
  {
    empId: "EMP004",
    name: "David Kim",
    department: "Engineering",
    basic: 55000,
    hra: 22000,
    other: 42583,
    gross: 119583,
    pf: 6600,
    tax: 13000,
    net: 98058,
  },
  {
    empId: "EMP005",
    name: "Priya Sharma",
    department: "Engineering",
    basic: 47500,
    hra: 19000,
    other: 36625,
    gross: 103125,
    pf: 5700,
    tax: 10000,
    net: 84562,
  },
  {
    empId: "EMP006",
    name: "James Wilson",
    department: "Sales",
    basic: 50000,
    hra: 20000,
    other: 38750,
    gross: 108750,
    pf: 6000,
    tax: 11000,
    net: 89175,
  },
  {
    empId: "EMP007",
    name: "Lisa Anderson",
    department: "Finance",
    basic: 52500,
    hra: 21000,
    other: 40563,
    gross: 114063,
    pf: 6300,
    tax: 12000,
    net: 93532,
  },
  {
    empId: "EMP008",
    name: "Robert Martinez",
    department: "Engineering",
    basic: 18229,
    hra: 7292,
    other: 14083,
    gross: 39604,
    pf: 2187,
    tax: 2500,
    net: 32476,
  },
]

const varianceData = [
  { category: "Basic Salary", current: 446000, previous: 430000, variance: 16000, percentage: 3.7 },
  { category: "HRA", current: 178400, previous: 172000, variance: 6400, percentage: 3.7 },
  { category: "Special Allowance", current: 133800, previous: 130000, variance: 3800, percentage: 2.9 },
  { category: "Incentives", current: 89200, previous: 75000, variance: 14200, percentage: 18.9 },
  { category: "PF Contribution", current: 71360, previous: 68800, variance: 2560, percentage: 3.7 },
  { category: "TDS Deducted", current: 76712, previous: 72000, variance: 4712, percentage: 6.5 },
]

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="text-foreground font-medium">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }} className="text-sm">
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function ReportsPage() {
  const [selectedMonth, setSelectedMonth] = useState("november-2024")
  const [selectedReport, setSelectedReport] = useState("salary-register")

  const reports = [
    {
      id: "salary-register",
      name: "Salary Register",
      icon: FileSpreadsheet,
      description: "Complete salary breakdown by employee",
    },
    { id: "cost-center", name: "Cost Center Report", icon: Building2, description: "Department-wise payroll costs" },
    { id: "variance", name: "Variance Report", icon: BarChart3, description: "Month-over-month payroll comparison" },
    { id: "bank-file", name: "Bank Transfer File", icon: DollarSign, description: "NEFT/RTGS salary transfer file" },
    { id: "form-16", name: "Form 16", icon: FileText, description: "Annual tax statement for employees" },
    { id: "pf-report", name: "PF Report", icon: Users, description: "Provident fund contribution details" },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Payroll Reports</h1>
          <p className="text-muted-foreground">Generate and export payroll reports</p>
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
        </div>
      </div>

      {/* Quick Reports */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {reports.map((report) => (
          <Card
            key={report.id}
            className={`bg-card border-border cursor-pointer transition-all hover:border-primary/50 ${
              selectedReport === report.id ? "border-primary bg-primary/5" : ""
            }`}
            onClick={() => setSelectedReport(report.id)}
          >
            <CardContent className="p-4 text-center">
              <report.icon
                className={`w-8 h-8 mx-auto mb-2 ${selectedReport === report.id ? "text-primary" : "text-muted-foreground"}`}
              />
              <p className="text-sm font-medium text-foreground">{report.name}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Payroll Trend</CardTitle>
            <CardDescription className="text-muted-foreground">6-month gross vs net payroll</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyPayrollData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(value) => `${value / 1000}K`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="gross" stroke="#3b82f6" strokeWidth={2} name="Gross" />
                  <Line type="monotone" dataKey="net" stroke="#10b981" strokeWidth={2} name="Net" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Department Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Department Distribution</CardTitle>
            <CardDescription className="text-muted-foreground">Payroll cost by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center">
              <ResponsiveContainer width="50%" height="100%">
                <PieChart>
                  <Pie data={departmentPieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
                    {departmentPieData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="w-1/2 space-y-2">
                {departmentCosts.map((dept, idx) => (
                  <div key={dept.department} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                      <span className="text-sm text-foreground">{dept.department}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{dept.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Salary Register */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-foreground">Salary Register - November 2024</CardTitle>
              <CardDescription className="text-muted-foreground">
                Complete salary breakdown for all employees
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-border bg-transparent">
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>
              <Button variant="outline" size="sm" className="border-border bg-transparent">
                <Mail className="w-4 h-4 mr-2" />
                Email
              </Button>
              <Button size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="text-muted-foreground">Emp ID</TableHead>
                  <TableHead className="text-muted-foreground">Name</TableHead>
                  <TableHead className="text-muted-foreground">Department</TableHead>
                  <TableHead className="text-muted-foreground text-right">Basic</TableHead>
                  <TableHead className="text-muted-foreground text-right">HRA</TableHead>
                  <TableHead className="text-muted-foreground text-right">Other</TableHead>
                  <TableHead className="text-muted-foreground text-right">Gross</TableHead>
                  <TableHead className="text-muted-foreground text-right">PF</TableHead>
                  <TableHead className="text-muted-foreground text-right">Tax</TableHead>
                  <TableHead className="text-muted-foreground text-right">Net</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salaryRegister.map((record) => (
                  <TableRow key={record.empId} className="border-border">
                    <TableCell className="text-muted-foreground">{record.empId}</TableCell>
                    <TableCell className="font-medium text-foreground">{record.name}</TableCell>
                    <TableCell className="text-muted-foreground">{record.department}</TableCell>
                    <TableCell className="text-right text-foreground">{formatCurrency(record.basic)}</TableCell>
                    <TableCell className="text-right text-foreground">{formatCurrency(record.hra)}</TableCell>
                    <TableCell className="text-right text-foreground">{formatCurrency(record.other)}</TableCell>
                    <TableCell className="text-right font-medium text-foreground">
                      {formatCurrency(record.gross)}
                    </TableCell>
                    <TableCell className="text-right text-amber-400">{formatCurrency(record.pf)}</TableCell>
                    <TableCell className="text-right text-amber-400">{formatCurrency(record.tax)}</TableCell>
                    <TableCell className="text-right font-medium text-emerald-400">
                      {formatCurrency(record.net)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <tfoot>
                <tr className="bg-muted/50 border-t border-border">
                  <td colSpan={3} className="py-3 px-4 font-semibold text-foreground">
                    Total ({salaryRegister.length} employees)
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-foreground">
                    {formatCurrency(salaryRegister.reduce((s, r) => s + r.basic, 0))}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-foreground">
                    {formatCurrency(salaryRegister.reduce((s, r) => s + r.hra, 0))}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-foreground">
                    {formatCurrency(salaryRegister.reduce((s, r) => s + r.other, 0))}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-foreground">
                    {formatCurrency(salaryRegister.reduce((s, r) => s + r.gross, 0))}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-amber-400">
                    {formatCurrency(salaryRegister.reduce((s, r) => s + r.pf, 0))}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-amber-400">
                    {formatCurrency(salaryRegister.reduce((s, r) => s + r.tax, 0))}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-emerald-400">
                    {formatCurrency(salaryRegister.reduce((s, r) => s + r.net, 0))}
                  </td>
                </tr>
              </tfoot>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Variance Report */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Variance Report</CardTitle>
          <CardDescription className="text-muted-foreground">
            Comparison with previous month (October 2024)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-muted-foreground">Category</TableHead>
                <TableHead className="text-muted-foreground text-right">Current Month</TableHead>
                <TableHead className="text-muted-foreground text-right">Previous Month</TableHead>
                <TableHead className="text-muted-foreground text-right">Variance</TableHead>
                <TableHead className="text-muted-foreground text-right">Change %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {varianceData.map((item) => (
                <TableRow key={item.category} className="border-border">
                  <TableCell className="font-medium text-foreground">{item.category}</TableCell>
                  <TableCell className="text-right text-foreground">{formatCurrency(item.current)}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{formatCurrency(item.previous)}</TableCell>
                  <TableCell className="text-right">
                    <span className={item.variance > 0 ? "text-amber-400" : "text-emerald-400"}>
                      {item.variance > 0 ? "+" : ""}
                      {formatCurrency(item.variance)}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant="outline"
                      className={
                        item.percentage > 5
                          ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                          : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                      }
                    >
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {item.percentage}%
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
