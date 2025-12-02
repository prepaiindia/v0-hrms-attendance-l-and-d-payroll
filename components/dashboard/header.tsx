"use client"

import { useAuth } from "@/lib/auth-context"
import { Bell, Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface HeaderProps {
  onMenuClick?: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user } = useAuth()

  const notifications = [
    { id: 1, title: "Leave request approved", time: "5 min ago", unread: true },
    { id: 2, title: "New course available", time: "1 hour ago", unread: true },
    { id: 3, title: "Payslip generated", time: "2 hours ago", unread: false },
  ]

  return (
    <header className="h-16 bg-card border-b border-border px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="lg:hidden text-foreground hover:bg-accent" onClick={onMenuClick}>
          <Menu className="w-5 h-5" />
        </Button>

        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search employees, courses, reports..."
            className="w-80 pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative text-foreground hover:bg-accent">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                2
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 bg-popover border-border">
            <div className="px-4 py-3 border-b border-border">
              <h3 className="font-semibold text-popover-foreground">Notifications</h3>
            </div>
            {notifications.map((notification) => (
              <DropdownMenuItem key={notification.id} className="px-4 py-3 cursor-pointer hover:bg-accent">
                <div className="flex items-start gap-3">
                  {notification.unread && <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />}
                  <div className={notification.unread ? "" : "ml-5"}>
                    <p className="text-sm text-popover-foreground">{notification.title}</p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="hidden md:flex items-center gap-3 pl-3 border-l border-border">
          <div className="text-right">
            <div className="text-sm font-medium text-foreground">{user?.name}</div>
            <div className="text-xs text-muted-foreground">{user?.designation}</div>
          </div>
          <Avatar className="w-9 h-9 border-2 border-border">
            <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
            <AvatarFallback className="bg-primary text-primary-foreground">
              {user?.name
                ?.split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
