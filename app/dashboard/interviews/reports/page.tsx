"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart3, TrendingUp, Brain, CheckCircle2, XCircle, Clock, Download } from "lucide-react"

// Aggregate stats
const stats = {
  totalInterviews: 45,
  completedThisMonth: 23,
  avgScore: 76,
  avgDuration: 42,
  hireRate: 34,
  strongHireRate: 12,
  maybeRate: 28,
  noHireRate: 26,
}

const scoreDistribution = [
  { range: "90-100", count: 5, color: "bg-emerald-500" },
  { range: "80-89", count: 12, color: "bg-emerald-400" },
  { range: "70-79", count: 15, color: "bg-amber-400" },
  { range: "60-69", count: 8, color: "bg-amber-500" },
  { range: "Below 60", count: 5, color: "bg-destructive" },
]

const skillAnalysis = [
  { skill: "Communication", avgScore: 82 },
  { skill: "Technical Knowledge", avgScore: 78 },
  { skill: "Problem Solving", avgScore: 75 },
  { skill: "Confidence", avgScore: 71 },
  { skill: "Culture Fit", avgScore: 80 },
]

const departmentStats = [
  { department: "Engineering", interviews: 25, avgScore: 78, hireRate: 36 },
  { department: "Product", interviews: 8, avgScore: 74, hireRate: 25 },
  { department: "Design", interviews: 6, avgScore: 82, hireRate: 50 },
  { department: "Sales", interviews: 4, avgScore: 71, hireRate: 25 },
  { department: "Marketing", interviews: 2, avgScore: 79, hireRate: 50 },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Interviews</p>
                <p className="text-3xl font-bold text-foreground">{stats.totalInterviews}</p>
                <p className="text-xs text-muted-foreground mt-1">{stats.completedThisMonth} this month</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Brain className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-violet-500/20 to-violet-500/5 border-violet-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. AI Score</p>
                <p className="text-3xl font-bold text-violet-400">{stats.avgScore}</p>
                <p className="text-xs text-muted-foreground mt-1">Out of 100</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-violet-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border-emerald-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Hire Rate</p>
                <p className="text-3xl font-bold text-emerald-400">{stats.hireRate}%</p>
                <p className="text-xs text-muted-foreground mt-1">+5% vs last month</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500/20 to-amber-500/5 border-amber-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Duration</p>
                <p className="text-3xl font-bold text-amber-400">{stats.avgDuration}m</p>
                <p className="text-xs text-muted-foreground mt-1">Per interview</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recommendation Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recommendation Distribution</CardTitle>
            <CardDescription className="text-muted-foreground">AI-generated hiring recommendations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-32 text-sm text-foreground">Strong Hire</div>
                <Progress value={stats.strongHireRate} className="flex-1 h-4" />
                <div className="w-12 text-right text-sm font-medium text-emerald-400">{stats.strongHireRate}%</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 text-sm text-foreground">Hire</div>
                <Progress value={stats.hireRate} className="flex-1 h-4" />
                <div className="w-12 text-right text-sm font-medium text-primary">{stats.hireRate}%</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 text-sm text-foreground">Maybe</div>
                <Progress value={stats.maybeRate} className="flex-1 h-4" />
                <div className="w-12 text-right text-sm font-medium text-amber-400">{stats.maybeRate}%</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 text-sm text-foreground">No Hire</div>
                <Progress value={stats.noHireRate} className="flex-1 h-4" />
                <div className="w-12 text-right text-sm font-medium text-destructive">{stats.noHireRate}%</div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-sm">Total Hires: {Math.round(stats.totalInterviews * 0.46)}</span>
                </div>
                <div className="flex items-center gap-2 text-destructive">
                  <XCircle className="w-4 h-4" />
                  <span className="text-sm">Rejected: {Math.round(stats.totalInterviews * 0.26)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Score Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Score Distribution</CardTitle>
            <CardDescription className="text-muted-foreground">
              AI interview scores across all candidates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between h-48 gap-3">
              {scoreDistribution.map((bucket) => (
                <div key={bucket.range} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className={`w-full ${bucket.color} rounded-t-md transition-all duration-500`}
                    style={{ height: `${(bucket.count / 20) * 100}%`, minHeight: "20px" }}
                  />
                  <span className="text-xs text-muted-foreground">{bucket.range}</span>
                  <span className="text-sm font-medium text-foreground">{bucket.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Skill Analysis */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-foreground">Skill Analysis</CardTitle>
              <CardDescription className="text-muted-foreground">
                Average scores across assessment categories
              </CardDescription>
            </div>
            <Button variant="outline" className="border-border bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {skillAnalysis.map((skill) => (
              <div key={skill.skill} className="text-center p-4 rounded-lg bg-muted/50 border border-border">
                <div className="relative w-20 h-20 mx-auto mb-3">
                  <svg className="w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="none"
                      className="text-muted"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray={`${(skill.avgScore / 100) * 220} 220`}
                      className={skill.avgScore >= 75 ? "text-emerald-400" : "text-amber-400"}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-foreground">
                    {skill.avgScore}
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground">{skill.skill}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Department Breakdown */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Department Breakdown</CardTitle>
          <CardDescription className="text-muted-foreground">AI interview performance by department</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Department</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Interviews</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Avg. Score</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Hire Rate</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {departmentStats.map((dept) => (
                  <tr key={dept.department} className="border-b border-border/50">
                    <td className="py-3 px-4 font-medium text-foreground">{dept.department}</td>
                    <td className="py-3 px-4 text-center text-foreground">{dept.interviews}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-medium ${dept.avgScore >= 75 ? "text-emerald-400" : "text-amber-400"}`}>
                        {dept.avgScore}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-medium ${dept.hireRate >= 40 ? "text-emerald-400" : "text-amber-400"}`}>
                        {dept.hireRate}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Badge
                        className={
                          dept.hireRate >= 40 ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                        }
                      >
                        {dept.hireRate >= 40 ? "On Track" : "Needs Attention"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
