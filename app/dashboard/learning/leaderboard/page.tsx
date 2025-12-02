"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Medal, Flame, Zap, TrendingUp, TrendingDown, Crown, Star, Target, Award } from "lucide-react"

// Generate leaderboard data
const leaderboardData = [
  {
    rank: 1,
    id: "EMP005",
    name: "Priya Sharma",
    avatar: "/professional-indian-woman-developer.jpg",
    department: "Engineering",
    points: 2450,
    coursesCompleted: 12,
    streak: 21,
    level: "Expert",
    change: 0,
    badges: ["Top Performer", "Streak Master", "Quick Learner"],
  },
  {
    rank: 2,
    id: "EMP004",
    name: "David Kim",
    avatar: "/professional-korean-man-developer.jpg",
    department: "Engineering",
    points: 1875,
    coursesCompleted: 8,
    streak: 5,
    level: "Pro",
    change: 1,
    badges: ["Fast Learner", "Quiz Master"],
  },
  {
    rank: 3,
    id: "EMP002",
    name: "Michael Chen",
    avatar: "/professional-asian-man-hr.jpg",
    department: "Human Resources",
    points: 1650,
    coursesCompleted: 7,
    streak: 12,
    level: "Pro",
    change: -1,
    badges: ["Course Champion", "Team Player"],
  },
  {
    rank: 4,
    id: "EMP003",
    name: "Emily Rodriguez",
    avatar: "/professional-latina-woman-manager.jpg",
    department: "Engineering",
    points: 1420,
    coursesCompleted: 6,
    streak: 8,
    level: "Intermediate",
    change: 2,
    badges: ["Leadership Star"],
  },
  {
    rank: 5,
    id: "EMP007",
    name: "Lisa Anderson",
    avatar: "/professional-woman-finance.png",
    department: "Finance",
    points: 1280,
    coursesCompleted: 5,
    streak: 3,
    level: "Intermediate",
    change: 0,
    badges: ["Consistent Learner"],
  },
  {
    rank: 6,
    id: "EMP006",
    name: "James Wilson",
    avatar: "/professional-sales-executive.png",
    department: "Sales",
    points: 980,
    coursesCompleted: 4,
    streak: 2,
    level: "Intermediate",
    change: -2,
    badges: [],
  },
  {
    rank: 7,
    id: "EMP008",
    name: "Robert Martinez",
    avatar: "/professional-hispanic-man-engineer.jpg",
    department: "Engineering",
    points: 750,
    coursesCompleted: 3,
    streak: 0,
    level: "Beginner",
    change: 0,
    badges: ["New Joiner"],
  },
  {
    rank: 8,
    id: "EMP001",
    name: "Sarah Johnson",
    avatar: "/professional-woman-executive.png",
    department: "Administration",
    points: 620,
    coursesCompleted: 2,
    streak: 1,
    level: "Beginner",
    change: 1,
    badges: [],
  },
]

const departmentLeaderboard = [
  { department: "Engineering", points: 6495, members: 4, avgPoints: 1624 },
  { department: "Human Resources", points: 1650, members: 1, avgPoints: 1650 },
  { department: "Finance", points: 1280, members: 1, avgPoints: 1280 },
  { department: "Sales", points: 980, members: 1, avgPoints: 980 },
  { department: "Administration", points: 620, members: 1, avgPoints: 620 },
]

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="w-6 h-6 text-amber-400" />
    case 2:
      return <Medal className="w-6 h-6 text-slate-300" />
    case 3:
      return <Medal className="w-6 h-6 text-amber-600" />
    default:
      return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
  }
}

const getRankBg = (rank: number) => {
  switch (rank) {
    case 1:
      return "bg-gradient-to-r from-amber-500/20 to-amber-500/5 border-amber-500/30"
    case 2:
      return "bg-gradient-to-r from-slate-400/20 to-slate-400/5 border-slate-400/30"
    case 3:
      return "bg-gradient-to-r from-amber-700/20 to-amber-700/5 border-amber-700/30"
    default:
      return "bg-muted/30 border-border"
  }
}

export default function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState("weekly")
  const currentUser = leaderboardData.find((u) => u.id === "EMP004")

  return (
    <div className="space-y-6">
      {/* Your Rank Card */}
      <Card className="bg-gradient-to-r from-primary/20 via-primary/10 to-chart-2/20 border-primary/30">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="w-16 h-16 border-2 border-primary">
                  <AvatarImage src={currentUser?.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-primary text-primary-foreground">DK</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground">
                  #{currentUser?.rank}
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Your Ranking</h2>
                <p className="text-muted-foreground">
                  You're ranked <span className="text-primary font-semibold">#{currentUser?.rank}</span> this week
                </p>
                <div className="flex items-center gap-1 mt-1 text-emerald-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">Up {currentUser?.change} position from last week</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 justify-end">
                <Zap className="w-5 h-5 text-amber-400" />
                <span className="text-3xl font-bold text-foreground">{currentUser?.points}</span>
              </div>
              <p className="text-muted-foreground">Total Points</p>
              <p className="text-sm text-muted-foreground mt-1">
                575 points to reach <span className="text-primary">#{(currentUser?.rank || 2) - 1}</span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Streak</p>
                <p className="text-2xl font-bold text-foreground">{currentUser?.streak} days</p>
              </div>
              <Flame className="w-8 h-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Courses Done</p>
                <p className="text-2xl font-bold text-foreground">{currentUser?.coursesCompleted}</p>
              </div>
              <Target className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Level</p>
                <p className="text-2xl font-bold text-foreground">{currentUser?.level}</p>
              </div>
              <Star className="w-8 h-8 text-violet-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Badges</p>
                <p className="text-2xl font-bold text-foreground">{currentUser?.badges.length}</p>
              </div>
              <Award className="w-8 h-8 text-emerald-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leaderboard Tabs */}
      <Tabs defaultValue="individual" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList className="bg-muted">
            <TabsTrigger value="individual">Individual</TabsTrigger>
            <TabsTrigger value="department">Department</TabsTrigger>
          </TabsList>
          <div className="flex gap-2">
            {["weekly", "monthly", "all-time"].map((tf) => (
              <Button
                key={tf}
                variant={timeframe === tf ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeframe(tf)}
                className={timeframe === tf ? "" : "border-border"}
              >
                {tf.charAt(0).toUpperCase() + tf.slice(1).replace("-", " ")}
              </Button>
            ))}
          </div>
        </div>

        <TabsContent value="individual">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Top Learners</CardTitle>
              <CardDescription className="text-muted-foreground">
                Rankings based on learning points earned this {timeframe.replace("-", " ")}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Top 3 Podium */}
              <div className="flex items-end justify-center gap-4 mb-8">
                {/* 2nd Place */}
                <div className="text-center">
                  <Avatar className="w-16 h-16 mx-auto border-2 border-slate-300">
                    <AvatarImage src={leaderboardData[1].avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {leaderboardData[1].name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <Medal className="w-6 h-6 text-slate-300 mx-auto mt-2" />
                  <p className="font-medium text-foreground mt-1">{leaderboardData[1].name.split(" ")[0]}</p>
                  <p className="text-sm text-muted-foreground">{leaderboardData[1].points} pts</p>
                  <div className="w-20 h-24 bg-slate-400/20 rounded-t-lg mt-2 flex items-center justify-center">
                    <span className="text-2xl font-bold text-slate-400">2</span>
                  </div>
                </div>

                {/* 1st Place */}
                <div className="text-center">
                  <div className="relative">
                    <Avatar className="w-20 h-20 mx-auto border-2 border-amber-400">
                      <AvatarImage src={leaderboardData[0].avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {leaderboardData[0].name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <Crown className="w-8 h-8 text-amber-400 absolute -top-4 left-1/2 transform -translate-x-1/2" />
                  </div>
                  <p className="font-medium text-foreground mt-2">{leaderboardData[0].name.split(" ")[0]}</p>
                  <p className="text-sm text-amber-400 font-semibold">{leaderboardData[0].points} pts</p>
                  <div className="w-20 h-32 bg-amber-400/20 rounded-t-lg mt-2 flex items-center justify-center">
                    <span className="text-3xl font-bold text-amber-400">1</span>
                  </div>
                </div>

                {/* 3rd Place */}
                <div className="text-center">
                  <Avatar className="w-16 h-16 mx-auto border-2 border-amber-600">
                    <AvatarImage src={leaderboardData[2].avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {leaderboardData[2].name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <Medal className="w-6 h-6 text-amber-600 mx-auto mt-2" />
                  <p className="font-medium text-foreground mt-1">{leaderboardData[2].name.split(" ")[0]}</p>
                  <p className="text-sm text-muted-foreground">{leaderboardData[2].points} pts</p>
                  <div className="w-20 h-16 bg-amber-700/20 rounded-t-lg mt-2 flex items-center justify-center">
                    <span className="text-2xl font-bold text-amber-600">3</span>
                  </div>
                </div>
              </div>

              {/* Full Rankings */}
              <div className="space-y-2">
                {leaderboardData.map((user) => (
                  <div
                    key={user.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${getRankBg(user.rank)} ${user.id === "EMP004" ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}`}
                  >
                    <div className="w-10 flex justify-center">{getRankIcon(user.rank)}</div>
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">{user.name}</span>
                        {user.id === "EMP004" && <Badge className="bg-primary/20 text-primary text-xs">You</Badge>}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{user.department}</span>
                        <span>•</span>
                        <span>{user.level}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-orange-400">
                        <Flame className="w-4 h-4" />
                        <span className="text-sm">{user.streak}</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1">
                          <Zap className="w-4 h-4 text-amber-400" />
                          <span className="font-semibold text-foreground">{user.points}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs">
                          {user.change > 0 ? (
                            <span className="text-emerald-400 flex items-center">
                              <TrendingUp className="w-3 h-3" />+{user.change}
                            </span>
                          ) : user.change < 0 ? (
                            <span className="text-destructive flex items-center">
                              <TrendingDown className="w-3 h-3" />
                              {user.change}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="department">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Department Rankings</CardTitle>
              <CardDescription className="text-muted-foreground">
                Combined learning performance by department
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentLeaderboard.map((dept, i) => (
                  <div
                    key={dept.department}
                    className={`flex items-center gap-4 p-4 rounded-lg border ${getRankBg(i + 1)}`}
                  >
                    <div className="w-10 flex justify-center">{getRankIcon(i + 1)}</div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{dept.department}</h3>
                      <p className="text-sm text-muted-foreground">{dept.members} team members</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4 text-amber-400" />
                        <span className="font-semibold text-foreground">{dept.points}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Avg: {dept.avgPoints} pts/member</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
