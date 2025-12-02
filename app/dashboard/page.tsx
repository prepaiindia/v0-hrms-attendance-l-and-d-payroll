"use client"

import type React from "react"

import { useAuth } from "@/lib/auth-context"
import { StatCard } from "@/components/dashboard/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import {
  Users,
  Clock,
  Calendar,
  GraduationCap,
  DollarSign,
  UserCheck,
  Brain,
  Award,
  ArrowRight,
  Building2,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react"
import { dashboardStats, attendanceRecords, leaveRequests, courseProgress, candidates } from "@/lib/dummy-data"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts"

const attendanceTrend = [
  { date: "Mon", present: 145, absent: 8, late: 3 },
  { date: "Tue", present: 148, absent: 5, late: 3 },
  { date: "Wed", present: 142, absent: 10, late: 4 },
  { date: "Thu", present: 150, absent: 4, late: 2 },
  { date: "Fri", present: 144, absent: 8, late: 4 },
]

const departmentDistribution = [
  { name: "Engineering", value: 45, color: "var(--chart-1)" },
  { name: "Sales", value: 25, color: "var(--chart-2)" },
  { name: "HR", value: 12, color: "var(--chart-3)" },
  { name: "Finance", value: 10, color: "var(--chart-4)" },
  { name: "Others", value: 8, color: "var(--chart-5)" },
]

const payrollTrend = [
  { month: "Aug", amount: 11.2 },
  { month: "Sep", amount: 11.5 },
  { month: "Oct", amount: 11.8 },
  { month: "Nov", amount: 12.1 },
  { month: "Dec", amount: 12.5 },
]

export default function DashboardPage() {
  const { user } = useAuth()

  const isAdmin = user?.role === "super_admin" || user?.role === "hr_admin"
  const isManager = user?.role === "manager"

  const recentAttendance = attendanceRecords.slice(0, 5)
  const pendingLeaves = leaveRequests.filter((l) => l.status === "pending").slice(0, 3)
  const recentCandidates = candidates.slice(0, 4)
  const myProgress = courseProgress.filter((p) => p.employeeId === "EMP004")

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name?.split(" ")[0]}!</h1>
          <p className="text-muted-foreground">Here's what's happening in your organization today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 px-3 py-1">
            <Building2 className="w-3 h-3 mr-1" />
            ACME Corp
          </Badge>
          <span className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Employees"
          value={dashboardStats.totalEmployees}
          change="+8 this month"
          changeType="positive"
          icon={Users}
        />
        <StatCard
          title="Present Today"
          value={dashboardStats.presentToday}
          description={`${Math.round((dashboardStats.presentToday / dashboardStats.activeEmployees) * 100)}% attendance`}
          icon={UserCheck}
          iconColor="bg-success/10"
        />
        <StatCard
          title="Open Positions"
          value={dashboardStats.openPositions}
          description={`${dashboardStats.candidatesInPipeline} candidates in pipeline`}
          icon={Brain}
        />
        <StatCard
          title="Payroll (Monthly)"
          value={`$${(dashboardStats.totalPayrollAmount / 1000000).toFixed(1)}M`}
          change="+3.2% vs last month"
          changeType="neutral"
          icon={DollarSign}
          iconColor="bg-chart-3/10"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Trend */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-card-foreground">Attendance Overview</CardTitle>
            <CardDescription>This week's attendance trend</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={attendanceTrend}>
                  <defs>
                    <linearGradient id="presentGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--card-foreground)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="present"
                    stroke="var(--chart-1)"
                    fill="url(#presentGradient)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="late"
                    stroke="var(--chart-3)"
                    fill="var(--chart-3)"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="absent"
                    stroke="var(--destructive)"
                    fill="var(--destructive)"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Department Distribution */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-card-foreground">Department Distribution</CardTitle>
            <CardDescription>Employee count by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {departmentDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--card-foreground)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {departmentDistribution.slice(0, 4).map((dept) => (
                <div key={dept.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
                  <span className="text-xs text-muted-foreground">{dept.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Leave Requests */}
        {(isAdmin || isManager) && (
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-card-foreground">Pending Approvals</CardTitle>
                <CardDescription>{pendingLeaves.length} leave requests pending</CardDescription>
              </div>
              <Calendar className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingLeaves.map((leave) => (
                <div key={leave.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-primary/20 text-primary text-xs">
                        {leave.employeeName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{leave.employeeName}</p>
                      <p className="text-xs text-muted-foreground">
                        {leave.type} • {leave.days} days
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" className="h-7 text-success hover:bg-success/10">
                      <CheckCircle2 className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-7 text-destructive hover:bg-destructive/10">
                      <AlertCircle className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-primary hover:bg-primary/10">
                View all requests <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Recent Candidates */}
        {(isAdmin || isManager) && (
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-card-foreground">Recent Candidates</CardTitle>
                <CardDescription>{dashboardStats.candidatesInPipeline} in pipeline</CardDescription>
              </div>
              <Brain className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="space-y-4">
              {recentCandidates.map((candidate) => (
                <div key={candidate.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-chart-2/20 text-chart-2 text-xs">
                        {candidate.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{candidate.name}</p>
                      <p className="text-xs text-muted-foreground">{candidate.position}</p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      candidate.status === "shortlisted"
                        ? "bg-success/10 text-success border-success/30"
                        : candidate.status === "ai_interview"
                          ? "bg-primary/10 text-primary border-primary/30"
                          : "bg-muted text-muted-foreground border-border"
                    }
                  >
                    {candidate.status.replace("_", " ")}
                  </Badge>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-primary hover:bg-primary/10">
                View all candidates <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* My Learning Progress */}
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-card-foreground">My Learning</CardTitle>
              <CardDescription>Course progress overview</CardDescription>
            </div>
            <GraduationCap className="w-5 h-5 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-4">
            {myProgress.map((progress) => (
              <div key={progress.courseId} className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-card-foreground">{progress.courseName}</p>
                  <span className="text-xs text-muted-foreground">{progress.progress}%</span>
                </div>
                <Progress value={progress.progress} className="h-2" />
                <div className="flex items-center gap-2">
                  {progress.badges.map((badge, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="text-xs bg-chart-3/10 text-chart-3 border-chart-3/30"
                    >
                      <Award className="w-3 h-3 mr-1" /> {badge}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
            <Button variant="ghost" className="w-full text-primary hover:bg-primary/10">
              Browse courses <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Payroll Overview for Admin */}
      {isAdmin && (
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-card-foreground">Payroll Trend</CardTitle>
              <CardDescription>Monthly payroll disbursement (in millions)</CardDescription>
            </div>
            <Badge variant="outline" className="bg-success/10 text-success border-success/30">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              {dashboardStats.payrollProcessed} processed
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={payrollTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickFormatter={(value) => `$${value}M`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--card-foreground)",
                    }}
                    formatter={(value: number) => [`$${value}M`, "Amount"]}
                  />
                  <Bar dataKey="amount" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <QuickActionCard icon={Clock} title="Mark Attendance" description="Clock in/out" href="/dashboard/attendance" />
        <QuickActionCard
          icon={Calendar}
          title="Apply Leave"
          description="Request time off"
          href="/dashboard/attendance/leaves"
        />
        <QuickActionCard
          icon={GraduationCap}
          title="Start Learning"
          description="Browse courses"
          href="/dashboard/learning"
        />
        <QuickActionCard
          icon={FileText}
          title="View Payslip"
          description="Download payslip"
          href="/dashboard/payroll/payslips"
        />
      </div>
    </div>
  )
}

function QuickActionCard({
  icon: Icon,
  title,
  description,
  href,
}: { icon: React.ElementType; title: string; description: string; href: string }) {
  return (
    <a href={href} className="block">
      <Card className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer group">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-card-foreground">{title}</p>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </CardContent>
      </Card>
    </a>
  )
}
