"use client"

import type React from "react"

import { useState } from "react"
import { employees, type Employee } from "@/lib/dummy-data"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  MoreHorizontal,
  Filter,
  Download,
  Mail,
  Phone,
  Building2,
  Calendar,
  FileText,
  Edit,
  Trash2,
  Eye,
  UserPlus,
} from "lucide-react"

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [showProfile, setShowProfile] = useState(false)

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-success/10 text-success border-success/30"
      case "on_leave":
        return "bg-warning/10 text-warning border-warning/30"
      case "inactive":
        return "bg-muted text-muted-foreground border-border"
      case "terminated":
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
          <h1 className="text-2xl font-bold text-foreground">Employee Directory</h1>
          <p className="text-muted-foreground">Manage your organization's workforce</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <UserPlus className="w-4 h-4 mr-2" />
          Add Employee
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-card-foreground">{employees.length}</div>
            <div className="text-sm text-muted-foreground">Total Employees</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-success">
              {employees.filter((e) => e.status === "active").length}
            </div>
            <div className="text-sm text-muted-foreground">Active</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-warning">
              {employees.filter((e) => e.status === "on_leave").length}
            </div>
            <div className="text-sm text-muted-foreground">On Leave</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">5</div>
            <div className="text-sm text-muted-foreground">Departments</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, ID, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input border-border text-foreground"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="border-border text-foreground hover:bg-accent bg-transparent">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
              <Button variant="outline" className="border-border text-foreground hover:bg-accent bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Employee Table */}
      <Card className="bg-card border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground">Employee</TableHead>
                <TableHead className="text-muted-foreground">Department</TableHead>
                <TableHead className="text-muted-foreground">Designation</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Joining Date</TableHead>
                <TableHead className="text-muted-foreground text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow key={employee.id} className="border-border hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10 border border-border">
                        <AvatarImage src={employee.avatar || "/placeholder.svg"} alt={employee.name} />
                        <AvatarFallback className="bg-primary/20 text-primary">
                          {employee.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-card-foreground">{employee.name}</div>
                        <div className="text-sm text-muted-foreground">{employee.employeeId}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-card-foreground">{employee.department}</TableCell>
                  <TableCell className="text-card-foreground">{employee.designation}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(employee.status)}>
                      {employee.status.replace("_", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(employee.joiningDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-popover border-border">
                        <DropdownMenuItem
                          className="text-popover-foreground hover:bg-accent cursor-pointer"
                          onClick={() => {
                            setSelectedEmployee(employee)
                            setShowProfile(true)
                          }}
                        >
                          <Eye className="w-4 h-4 mr-2" /> View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-popover-foreground hover:bg-accent cursor-pointer">
                          <Edit className="w-4 h-4 mr-2" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-popover-foreground hover:bg-accent cursor-pointer">
                          <Mail className="w-4 h-4 mr-2" /> Send Email
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive hover:bg-destructive/10 cursor-pointer">
                          <Trash2 className="w-4 h-4 mr-2" /> Deactivate
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Employee Profile Dialog */}
      <Dialog open={showProfile} onOpenChange={setShowProfile}>
        <DialogContent className="max-w-3xl bg-card border-border text-card-foreground">
          {selectedEmployee && (
            <>
              <DialogHeader>
                <DialogTitle className="text-foreground">Employee Profile</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Complete employee information and documents
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="personal" className="mt-4">
                <TabsList className="bg-muted border border-border">
                  <TabsTrigger
                    value="personal"
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    Personal
                  </TabsTrigger>
                  <TabsTrigger
                    value="employment"
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    Employment
                  </TabsTrigger>
                  <TabsTrigger
                    value="documents"
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    Documents
                  </TabsTrigger>
                  <TabsTrigger
                    value="skills"
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    Skills
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="personal" className="mt-4 space-y-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-20 h-20 border-2 border-border">
                      <AvatarImage src={selectedEmployee.avatar || "/placeholder.svg"} alt={selectedEmployee.name} />
                      <AvatarFallback className="bg-primary/20 text-primary text-2xl">
                        {selectedEmployee.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{selectedEmployee.name}</h3>
                      <p className="text-muted-foreground">{selectedEmployee.designation}</p>
                      <Badge variant="outline" className={getStatusColor(selectedEmployee.status)}>
                        {selectedEmployee.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <InfoItem icon={Mail} label="Email" value={selectedEmployee.email} />
                    <InfoItem icon={Phone} label="Phone" value={selectedEmployee.phone} />
                    <InfoItem icon={Building2} label="Address" value={selectedEmployee.address} />
                    <InfoItem icon={Phone} label="Emergency Contact" value={selectedEmployee.emergencyContact} />
                  </div>
                </TabsContent>

                <TabsContent value="employment" className="mt-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <InfoItem label="Employee ID" value={selectedEmployee.employeeId} />
                    <InfoItem label="Department" value={selectedEmployee.department} />
                    <InfoItem label="Designation" value={selectedEmployee.designation} />
                    <InfoItem label="Reporting To" value={selectedEmployee.reportingTo} />
                    <InfoItem
                      icon={Calendar}
                      label="Joining Date"
                      value={new Date(selectedEmployee.joiningDate).toLocaleDateString()}
                    />
                    <InfoItem label="Salary" value={`$${selectedEmployee.salary.toLocaleString()}/year`} />
                    <InfoItem label="PAN Number" value={selectedEmployee.panNumber} />
                    <InfoItem label="Bank Account" value={selectedEmployee.bankAccount} />
                  </div>
                </TabsContent>

                <TabsContent value="documents" className="mt-4">
                  {selectedEmployee.documents.length > 0 ? (
                    <div className="space-y-3">
                      {selectedEmployee.documents.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-lg">
                              <FileText className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <div className="font-medium text-foreground">{doc.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {doc.type.replace("_", " ")} • {doc.size} • Uploaded{" "}
                                {new Date(doc.uploadedAt).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                            <Download className="w-4 h-4 mr-2" /> Download
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">No documents uploaded yet</div>
                  )}
                </TabsContent>

                <TabsContent value="skills" className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedEmployee.skills.map((skill, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="bg-primary/10 text-primary border-primary/30 px-3 py-1"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function InfoItem({ icon: Icon, label, value }: { icon?: React.ElementType; label: string; value: string }) {
  return (
    <div className="p-3 bg-muted/30 rounded-lg border border-border">
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className="flex items-center gap-2 text-foreground">
        {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
        <span className="text-sm">{value}</span>
      </div>
    </div>
  )
}
