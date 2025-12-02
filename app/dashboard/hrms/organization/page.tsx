"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Building2, Users } from "lucide-react"

const departments = [
  {
    name: "Engineering",
    head: "Emily Rodriguez",
    headAvatar: "/professional-latina-woman-manager.jpg",
    employees: 45,
    teams: ["Frontend", "Backend", "DevOps", "QA"],
    color: "bg-primary/10 text-primary border-primary/30",
  },
  {
    name: "Sales",
    head: "James Wilson",
    headAvatar: "/professional-sales-man.jpg",
    employees: 25,
    teams: ["Enterprise", "SMB", "Partnerships"],
    color: "bg-chart-2/10 text-chart-2 border-chart-2/30",
  },
  {
    name: "Human Resources",
    head: "Michael Chen",
    headAvatar: "/professional-asian-man-hr.jpg",
    employees: 12,
    teams: ["Recruitment", "Employee Relations", "L&D"],
    color: "bg-chart-3/10 text-chart-3 border-chart-3/30",
  },
  {
    name: "Finance",
    head: "Lisa Anderson",
    headAvatar: "/professional-woman-finance.png",
    employees: 10,
    teams: ["Accounting", "Payroll", "FP&A"],
    color: "bg-chart-4/10 text-chart-4 border-chart-4/30",
  },
  {
    name: "Administration",
    head: "Sarah Johnson",
    headAvatar: "/professional-woman-executive.png",
    employees: 8,
    teams: ["Operations", "Facilities", "IT Support"],
    color: "bg-chart-5/10 text-chart-5 border-chart-5/30",
  },
]

const orgHierarchy = [
  {
    name: "Sarah Johnson",
    title: "CEO & Super Administrator",
    avatar: "/professional-woman-executive-ceo.jpg",
    children: [
      {
        name: "Emily Rodriguez",
        title: "Engineering Manager",
        avatar: "/professional-latina-engineer.jpg",
        children: [
          { name: "David Kim", title: "Senior Developer", avatar: "/korean-developer.jpg" },
          { name: "Priya Sharma", title: "Full Stack Developer", avatar: "/indian-woman-developer.png" },
          { name: "Robert Martinez", title: "DevOps Engineer", avatar: "/hispanic-man-engineer.jpg" },
        ],
      },
      {
        name: "Michael Chen",
        title: "HR Manager",
        avatar: "/asian-professional-man.png",
        children: [],
      },
      {
        name: "James Wilson",
        title: "Sales Manager",
        avatar: "/sales-man-professional.jpg",
        children: [],
      },
      {
        name: "Lisa Anderson",
        title: "Finance Manager",
        avatar: "/woman-finance-manager.jpg",
        children: [],
      },
    ],
  },
]

export default function OrganizationPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Organization Structure</h1>
        <p className="text-muted-foreground">View company hierarchy and departments</p>
      </div>

      {/* Company Overview */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-primary/10 rounded-2xl">
              <Building2 className="w-10 h-10 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-card-foreground">ACME Corporation</h2>
              <p className="text-muted-foreground">Technology & Software Development</p>
              <div className="flex items-center gap-4 mt-2">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                  <Users className="w-3 h-3 mr-1" />
                  156 Employees
                </Badge>
                <Badge variant="outline" className="bg-chart-2/10 text-chart-2 border-chart-2/30">
                  5 Departments
                </Badge>
                <Badge variant="outline" className="bg-chart-3/10 text-chart-3 border-chart-3/30">
                  San Francisco, CA
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Departments Grid */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Departments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {departments.map((dept) => (
            <Card
              key={dept.name}
              className="bg-card border-border hover:border-primary/30 transition-colors cursor-pointer"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-card-foreground">{dept.name}</h3>
                    <p className="text-sm text-muted-foreground">{dept.employees} employees</p>
                  </div>
                  <Badge variant="outline" className={dept.color}>
                    {dept.teams.length} teams
                  </Badge>
                </div>

                <div className="flex items-center gap-3 mb-4 p-3 bg-muted/30 rounded-lg">
                  <Avatar className="w-10 h-10 border border-border">
                    <AvatarImage src={dept.headAvatar || "/placeholder.svg"} alt={dept.head} />
                    <AvatarFallback className="bg-primary/20 text-primary">
                      {dept.head
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-medium text-card-foreground">{dept.head}</div>
                    <div className="text-xs text-muted-foreground">Department Head</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {dept.teams.map((team) => (
                    <Badge
                      key={team}
                      variant="outline"
                      className="text-xs bg-muted/50 text-muted-foreground border-border"
                    >
                      {team}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Organization Chart */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Organization Hierarchy</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="min-w-[800px] py-8">
              {orgHierarchy.map((ceo) => (
                <div key={ceo.name} className="flex flex-col items-center">
                  {/* CEO */}
                  <OrgCard name={ceo.name} title={ceo.title} avatar={ceo.avatar} isHead />

                  {/* Line down */}
                  <div className="w-0.5 h-8 bg-border" />

                  {/* Horizontal line */}
                  <div className="w-[600px] h-0.5 bg-border" />

                  {/* Lines down to children */}
                  <div className="flex justify-between w-[600px]">
                    {ceo.children.map((_, index) => (
                      <div key={index} className="w-0.5 h-8 bg-border" />
                    ))}
                  </div>

                  {/* Managers */}
                  <div className="flex gap-8 justify-center">
                    {ceo.children.map((manager) => (
                      <div key={manager.name} className="flex flex-col items-center">
                        <OrgCard name={manager.name} title={manager.title} avatar={manager.avatar} />

                        {manager.children.length > 0 && (
                          <>
                            <div className="w-0.5 h-6 bg-border" />
                            <div className="flex gap-4">
                              {manager.children.map((emp) => (
                                <OrgCard key={emp.name} name={emp.name} title={emp.title} avatar={emp.avatar} isSmall />
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function OrgCard({
  name,
  title,
  avatar,
  isHead = false,
  isSmall = false,
}: {
  name: string
  title: string
  avatar: string
  isHead?: boolean
  isSmall?: boolean
}) {
  return (
    <div
      className={`
      p-4 bg-muted/30 rounded-xl border border-border text-center
      ${isHead ? "border-primary/30 bg-primary/5" : ""}
      ${isSmall ? "p-3" : ""}
    `}
    >
      <Avatar className={`mx-auto mb-2 border border-border ${isSmall ? "w-10 h-10" : "w-14 h-14"}`}>
        <AvatarImage src={avatar || "/placeholder.svg"} alt={name} />
        <AvatarFallback className="bg-primary/20 text-primary">
          {name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </AvatarFallback>
      </Avatar>
      <div className={`font-medium text-card-foreground ${isSmall ? "text-sm" : ""}`}>{name}</div>
      <div className={`text-muted-foreground ${isSmall ? "text-xs" : "text-sm"}`}>{title}</div>
    </div>
  )
}
