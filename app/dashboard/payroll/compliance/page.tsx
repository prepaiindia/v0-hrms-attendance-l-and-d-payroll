"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  FileText,
  Download,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Upload,
  Eye,
  Shield,
  Building2,
  Landmark,
  Receipt,
  Calendar,
} from "lucide-react"

const pfRecords = [
  {
    month: "November 2024",
    employees: 8,
    contribution: 71360,
    employerShare: 35680,
    employeeShare: 35680,
    status: "filed",
    filedDate: "Dec 10, 2024",
    challanNo: "PF2024110001",
  },
  {
    month: "October 2024",
    employees: 8,
    contribution: 70200,
    employerShare: 35100,
    employeeShare: 35100,
    status: "filed",
    filedDate: "Nov 12, 2024",
    challanNo: "PF2024100001",
  },
  {
    month: "September 2024",
    employees: 7,
    contribution: 65800,
    employerShare: 32900,
    employeeShare: 32900,
    status: "filed",
    filedDate: "Oct 11, 2024",
    challanNo: "PF2024090001",
  },
]

const esiRecords = [
  {
    month: "November 2024",
    eligibleEmployees: 3,
    contribution: 7128,
    employerShare: 4752,
    employeeShare: 2376,
    status: "filed",
    filedDate: "Dec 10, 2024",
    challanNo: "ESI2024110001",
  },
  {
    month: "October 2024",
    eligibleEmployees: 3,
    contribution: 7000,
    employerShare: 4667,
    employeeShare: 2333,
    status: "filed",
    filedDate: "Nov 12, 2024",
    challanNo: "ESI2024100001",
  },
  {
    month: "September 2024",
    eligibleEmployees: 3,
    contribution: 6850,
    employerShare: 4567,
    employeeShare: 2283,
    status: "filed",
    filedDate: "Oct 11, 2024",
    challanNo: "ESI2024090001",
  },
]

const ptRecords = [
  { month: "November 2024", employees: 8, totalTax: 1600, status: "pending", dueDate: "Dec 20, 2024" },
  {
    month: "October 2024",
    employees: 8,
    totalTax: 1600,
    status: "filed",
    filedDate: "Nov 18, 2024",
    challanNo: "PT2024100001",
  },
  {
    month: "September 2024",
    employees: 7,
    totalTax: 1400,
    status: "filed",
    filedDate: "Oct 17, 2024",
    challanNo: "PT2024090001",
  },
]

const tdsRecords = [
  { quarter: "Q3 FY24-25", employees: 8, totalTds: 230136, status: "pending", dueDate: "Jan 7, 2025" },
  {
    quarter: "Q2 FY24-25",
    employees: 8,
    totalTds: 218500,
    status: "filed",
    filedDate: "Oct 5, 2024",
    acknowledgement: "TDS24Q2001234",
  },
  {
    quarter: "Q1 FY24-25",
    employees: 7,
    totalTds: 195200,
    status: "filed",
    filedDate: "Jul 8, 2024",
    acknowledgement: "TDS24Q1001234",
  },
]

const complianceCalendar = [
  { task: "PF ECR Filing", dueDate: "Dec 15, 2024", status: "upcoming", priority: "high" },
  { task: "ESIC Filing", dueDate: "Dec 15, 2024", status: "upcoming", priority: "high" },
  { task: "Professional Tax Payment", dueDate: "Dec 20, 2024", status: "upcoming", priority: "medium" },
  { task: "TDS Q3 Filing", dueDate: "Jan 7, 2025", status: "upcoming", priority: "high" },
  { task: "Form 16 Generation", dueDate: "May 31, 2025", status: "planned", priority: "high" },
]

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function CompliancePage() {
  const [showGenerateDialog, setShowGenerateDialog] = useState(false)
  const [generatingReport, setGeneratingReport] = useState<string | null>(null)

  const handleGenerateReport = (reportType: string) => {
    setGeneratingReport(reportType)
    setTimeout(() => {
      setGeneratingReport(null)
    }, 2000)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "filed":
        return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Filed</Badge>
      case "pending":
        return <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">Pending</Badge>
      case "upcoming":
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Upcoming</Badge>
      case "planned":
        return <Badge className="bg-muted text-muted-foreground border-border">Planned</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Statutory Compliance</h1>
          <p className="text-muted-foreground">PF, ESI, PT, TDS filings and reports</p>
        </div>
        <Dialog open={showGenerateDialog} onOpenChange={setShowGenerateDialog}>
          <DialogTrigger asChild>
            <Button>
              <FileText className="w-4 h-4 mr-2" />
              Generate Reports
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">Generate Compliance Reports</DialogTitle>
              <DialogDescription className="text-muted-foreground">Select a report type to generate</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Button
                variant="outline"
                className="h-20 flex-col border-border bg-transparent hover:bg-muted/50"
                onClick={() => handleGenerateReport("pf")}
                disabled={generatingReport === "pf"}
              >
                <Shield className="w-6 h-6 mb-2 text-primary" />
                {generatingReport === "pf" ? "Generating..." : "PF ECR File"}
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col border-border bg-transparent hover:bg-muted/50"
                onClick={() => handleGenerateReport("esi")}
                disabled={generatingReport === "esi"}
              >
                <Building2 className="w-6 h-6 mb-2 text-emerald-400" />
                {generatingReport === "esi" ? "Generating..." : "ESIC File"}
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col border-border bg-transparent hover:bg-muted/50"
                onClick={() => handleGenerateReport("pt")}
                disabled={generatingReport === "pt"}
              >
                <Landmark className="w-6 h-6 mb-2 text-amber-400" />
                {generatingReport === "pt" ? "Generating..." : "PT Challan"}
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col border-border bg-transparent hover:bg-muted/50"
                onClick={() => handleGenerateReport("form16")}
                disabled={generatingReport === "form16"}
              >
                <Receipt className="w-6 h-6 mb-2 text-violet-400" />
                {generatingReport === "form16" ? "Generating..." : "Form 16"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">PF Status</p>
                <p className="text-lg font-semibold text-foreground">Up to Date</p>
                <p className="text-xs text-emerald-400 mt-1">Last filed: Dec 10</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border-emerald-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">ESI Status</p>
                <p className="text-lg font-semibold text-foreground">Up to Date</p>
                <p className="text-xs text-emerald-400 mt-1">Last filed: Dec 10</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500/20 to-amber-500/5 border-amber-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">PT Status</p>
                <p className="text-lg font-semibold text-foreground">Pending</p>
                <p className="text-xs text-amber-400 mt-1">Due: Dec 20</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-violet-500/20 to-violet-500/5 border-violet-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">TDS Status</p>
                <p className="text-lg font-semibold text-foreground">Q3 Pending</p>
                <p className="text-xs text-amber-400 mt-1">Due: Jan 7</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-violet-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="pf" className="space-y-4">
            <TabsList className="bg-muted/50 border border-border">
              <TabsTrigger value="pf">PF (EPF)</TabsTrigger>
              <TabsTrigger value="esi">ESI</TabsTrigger>
              <TabsTrigger value="pt">Professional Tax</TabsTrigger>
              <TabsTrigger value="tds">TDS</TabsTrigger>
            </TabsList>

            <TabsContent value="pf">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Provident Fund Records</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Monthly PF contribution and filing status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border">
                        <TableHead className="text-muted-foreground">Month</TableHead>
                        <TableHead className="text-muted-foreground text-center">Employees</TableHead>
                        <TableHead className="text-muted-foreground text-right">Total</TableHead>
                        <TableHead className="text-muted-foreground text-center">Status</TableHead>
                        <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pfRecords.map((record, idx) => (
                        <TableRow key={idx} className="border-border">
                          <TableCell className="font-medium text-foreground">{record.month}</TableCell>
                          <TableCell className="text-center text-muted-foreground">{record.employees}</TableCell>
                          <TableCell className="text-right text-foreground">
                            {formatCurrency(record.contribution)}
                          </TableCell>
                          <TableCell className="text-center">{getStatusBadge(record.status)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Download className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="esi">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">ESI Records</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Employee State Insurance contribution and filing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border">
                        <TableHead className="text-muted-foreground">Month</TableHead>
                        <TableHead className="text-muted-foreground text-center">Eligible</TableHead>
                        <TableHead className="text-muted-foreground text-right">Total</TableHead>
                        <TableHead className="text-muted-foreground text-center">Status</TableHead>
                        <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {esiRecords.map((record, idx) => (
                        <TableRow key={idx} className="border-border">
                          <TableCell className="font-medium text-foreground">{record.month}</TableCell>
                          <TableCell className="text-center text-muted-foreground">
                            {record.eligibleEmployees}
                          </TableCell>
                          <TableCell className="text-right text-foreground">
                            {formatCurrency(record.contribution)}
                          </TableCell>
                          <TableCell className="text-center">{getStatusBadge(record.status)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Download className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pt">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Professional Tax Records</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    State-wise professional tax filings
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border">
                        <TableHead className="text-muted-foreground">Month</TableHead>
                        <TableHead className="text-muted-foreground text-center">Employees</TableHead>
                        <TableHead className="text-muted-foreground text-right">Total Tax</TableHead>
                        <TableHead className="text-muted-foreground text-center">Status</TableHead>
                        <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ptRecords.map((record, idx) => (
                        <TableRow key={idx} className="border-border">
                          <TableCell className="font-medium text-foreground">{record.month}</TableCell>
                          <TableCell className="text-center text-muted-foreground">{record.employees}</TableCell>
                          <TableCell className="text-right text-foreground">
                            {formatCurrency(record.totalTax)}
                          </TableCell>
                          <TableCell className="text-center">{getStatusBadge(record.status)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              {record.status === "pending" ? (
                                <Button size="sm" className="h-8">
                                  <Upload className="w-4 h-4 mr-1" />
                                  File
                                </Button>
                              ) : (
                                <>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <Download className="w-4 h-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tds">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">TDS Records</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Quarterly TDS deductions and filings
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border">
                        <TableHead className="text-muted-foreground">Quarter</TableHead>
                        <TableHead className="text-muted-foreground text-center">Employees</TableHead>
                        <TableHead className="text-muted-foreground text-right">Total TDS</TableHead>
                        <TableHead className="text-muted-foreground text-center">Status</TableHead>
                        <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tdsRecords.map((record, idx) => (
                        <TableRow key={idx} className="border-border">
                          <TableCell className="font-medium text-foreground">{record.quarter}</TableCell>
                          <TableCell className="text-center text-muted-foreground">{record.employees}</TableCell>
                          <TableCell className="text-right text-foreground">
                            {formatCurrency(record.totalTds)}
                          </TableCell>
                          <TableCell className="text-center">{getStatusBadge(record.status)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              {record.status === "pending" ? (
                                <Button size="sm" className="h-8">
                                  <Upload className="w-4 h-4 mr-1" />
                                  File
                                </Button>
                              ) : (
                                <>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <Download className="w-4 h-4" />
                                  </Button>
                                </>
                              )}
                            </div>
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

        {/* Compliance Calendar */}
        <div className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Compliance Calendar
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {complianceCalendar.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border"
                >
                  <div>
                    <p className="font-medium text-foreground text-sm">{item.task}</p>
                    <p className="text-xs text-muted-foreground">{item.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.priority === "high" && <span className="w-2 h-2 rounded-full bg-red-400" />}
                    {getStatusBadge(item.status)}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Compliance Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-emerald-400">92%</div>
                <p className="text-sm text-muted-foreground">Excellent Standing</p>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">On-time Filings</span>
                    <span className="text-foreground">95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Accuracy</span>
                    <span className="text-foreground">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Documentation</span>
                    <span className="text-foreground">88%</span>
                  </div>
                  <Progress value={88} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
