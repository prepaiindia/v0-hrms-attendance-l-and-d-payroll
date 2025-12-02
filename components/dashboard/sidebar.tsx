"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  Clock,
  GraduationCap,
  Brain,
  DollarSign,
  FileText,
  Settings,
  LogOut,
  Building2,
  ChevronDown,
  UserCircle,
  Calendar,
  MapPin,
  Award,
  BarChart3,
  Receipt,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"

interface NavItem {
  title: string
  href: string
  icon: React.ElementType
  roles?: string[]
  children?: { title: string; href: string; icon: React.ElementType }[]
}

const navigation: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    title: "HRMS",
    href: "/dashboard/hrms",
    icon: Users,
    children: [
      { title: "Employees", href: "/dashboard/hrms/employees", icon: Users },
      { title: "Documents", href: "/dashboard/hrms/documents", icon: FileText },
      { title: "Organization", href: "/dashboard/hrms/organization", icon: Building2 },
    ],
  },
  {
    title: "Attendance",
    href: "/dashboard/attendance",
    icon: Clock,
    children: [
      { title: "Overview", href: "/dashboard/attendance", icon: Clock },
      { title: "Time Logs", href: "/dashboard/attendance/logs", icon: Calendar },
      { title: "Geo Tracking", href: "/dashboard/attendance/geo", icon: MapPin },
      { title: "Leaves", href: "/dashboard/attendance/leaves", icon: Calendar },
    ],
  },
  {
    title: "Learning & Dev",
    href: "/dashboard/learning",
    icon: GraduationCap,
    children: [
      { title: "Courses", href: "/dashboard/learning", icon: GraduationCap },
      { title: "My Progress", href: "/dashboard/learning/progress", icon: BarChart3 },
      { title: "Certificates", href: "/dashboard/learning/certificates", icon: Award },
      { title: "Leaderboard", href: "/dashboard/learning/leaderboard", icon: Award },
    ],
  },
  {
    title: "AI Interview",
    href: "/dashboard/interviews",
    icon: Brain,
    roles: ["super_admin", "hr_admin", "manager"],
    children: [
      { title: "Candidates", href: "/dashboard/interviews", icon: Users },
      { title: "Scheduled", href: "/dashboard/interviews/scheduled", icon: Calendar },
      { title: "Reports", href: "/dashboard/interviews/reports", icon: BarChart3 },
    ],
  },
  {
    title: "Payroll",
    href: "/dashboard/payroll",
    icon: DollarSign,
    children: [
      { title: "Overview", href: "/dashboard/payroll", icon: DollarSign },
      { title: "Payslips", href: "/dashboard/payroll/payslips", icon: FileText },
      { title: "Reimbursements", href: "/dashboard/payroll/reimbursements", icon: Receipt },
    ],
  },
  {
    title: "Reports",
    href: "/dashboard/reports",
    icon: BarChart3,
    roles: ["super_admin", "hr_admin"],
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    roles: ["super_admin", "hr_admin"],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [expandedItems, setExpandedItems] = useState<string[]>([
    "HRMS",
    "Attendance",
    "Learning & Dev",
    "AI Interview",
    "Payroll",
  ])

  const toggleExpanded = (title: string) => {
    setExpandedItems((prev) => (prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]))
  }

  const filteredNavigation = navigation.filter((item) => {
    if (!item.roles) return true
    return item.roles.includes(user?.role || "")
  })

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "super_admin":
        return "bg-primary/20 text-primary"
      case "hr_admin":
        return "bg-chart-2/20 text-chart-2"
      case "manager":
        return "bg-chart-3/20 text-chart-3"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
          <Building2 className="w-6 h-6 text-primary-foreground" />
        </div>
        <div>
          <span className="text-lg font-bold text-sidebar-foreground">ACME HRMS</span>
          <div className="text-xs text-muted-foreground">Enterprise Suite</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {filteredNavigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            const isExpanded = expandedItems.includes(item.title)
            const Icon = item.icon

            return (
              <li key={item.title}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => toggleExpanded(item.title)}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-primary"
                          : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        {item.title}
                      </div>
                      <ChevronDown className={cn("w-4 h-4 transition-transform", isExpanded && "rotate-180")} />
                    </button>
                    {isExpanded && (
                      <ul className="mt-1 ml-4 space-y-1 border-l border-sidebar-border pl-4">
                        {item.children.map((child) => {
                          const childActive = pathname === child.href
                          const ChildIcon = child.icon
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={cn(
                                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                                  childActive
                                    ? "bg-primary/10 text-primary font-medium"
                                    : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                                )}
                              >
                                <ChildIcon className="w-4 h-4" />
                                {child.title}
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-primary"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    {item.title}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-sidebar-border">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-sidebar-accent transition-colors">
              <Avatar className="w-10 h-10 border-2 border-sidebar-border">
                <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {user?.name
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-left">
                <div className="text-sm font-medium text-sidebar-foreground">{user?.name}</div>
                <div className={cn("text-xs px-1.5 py-0.5 rounded inline-block", getRoleBadgeColor(user?.role || ""))}>
                  {user?.role?.replace("_", " ").toUpperCase()}
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-popover border-border">
            <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
              <UserCircle className="mr-2 h-4 w-4" />
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem onClick={logout} className="text-destructive hover:bg-destructive/10">
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
