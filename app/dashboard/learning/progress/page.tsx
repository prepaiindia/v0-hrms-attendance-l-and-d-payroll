"use client"

import { courseProgress, courses } from "@/lib/dummy-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Trophy, Flame, Target, CheckCircle2, Play, Award, Zap, Star, TrendingUp } from "lucide-react"

const badges = [
  { id: "1", name: "Fast Learner", description: "Complete a course in under a week", icon: Flame, earned: true },
  { id: "2", name: "Quiz Master", description: "Score 90%+ on 5 quizzes", icon: Target, earned: true },
  { id: "3", name: "Course Champion", description: "Complete a course with 95%+ score", icon: Trophy, earned: true },
  { id: "4", name: "Streak Keeper", description: "Learn for 7 consecutive days", icon: Flame, earned: false },
  { id: "5", name: "Knowledge Seeker", description: "Enroll in 10 courses", icon: BookOpen, earned: false },
  { id: "6", name: "Top Performer", description: "Reach #1 on the leaderboard", icon: Star, earned: false },
]

const weeklyActivity = [
  { day: "Mon", hours: 2.5 },
  { day: "Tue", hours: 1.8 },
  { day: "Wed", hours: 3.2 },
  { day: "Thu", hours: 2.0 },
  { day: "Fri", hours: 1.5 },
  { day: "Sat", hours: 0.5 },
  { day: "Sun", hours: 0 },
]

export default function ProgressPage() {
  const userProgress = courseProgress.filter((p) => p.employeeId === "EMP004")
  const totalPoints = userProgress.reduce((sum, p) => sum + p.earnedPoints, 0)
  const currentStreak = 5

  const inProgress = userProgress.filter((p) => p.status === "in_progress")
  const completed = userProgress.filter((p) => p.status === "completed")

  const getCourseDetails = (courseId: string) => courses.find((c) => c.id === courseId)

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Points</p>
                <p className="text-3xl font-bold text-primary">{totalPoints}</p>
                <p className="text-xs text-muted-foreground mt-1">425 to next level</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500/20 to-amber-500/5 border-amber-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Streak</p>
                <p className="text-3xl font-bold text-amber-400">{currentStreak} days</p>
                <p className="text-xs text-muted-foreground mt-1">Keep it going!</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                <Flame className="w-6 h-6 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border-emerald-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Courses Completed</p>
                <p className="text-3xl font-bold text-emerald-400">{completed.length}</p>
                <p className="text-xs text-muted-foreground mt-1">{inProgress.length} in progress</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-violet-500/20 to-violet-500/5 border-violet-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Badges Earned</p>
                <p className="text-3xl font-bold text-violet-400">{badges.filter((b) => b.earned).length}</p>
                <p className="text-xs text-muted-foreground mt-1">of {badges.length} total</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center">
                <Award className="w-6 h-6 text-violet-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Activity */}
        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-foreground">Weekly Activity</CardTitle>
            <CardDescription className="text-muted-foreground">Your learning hours this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between h-48 gap-2">
              {weeklyActivity.map((day, i) => (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-primary/20 rounded-t-md relative overflow-hidden"
                    style={{ height: `${(day.hours / 4) * 100}%`, minHeight: day.hours > 0 ? "20px" : "4px" }}
                  >
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-primary transition-all duration-500"
                      style={{ height: "100%" }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{day.day}</span>
                  <span className="text-xs font-medium text-foreground">{day.hours}h</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total this week</p>
                <p className="text-2xl font-bold text-foreground">
                  {weeklyActivity.reduce((sum, d) => sum + d.hours, 0).toFixed(1)} hours
                </p>
              </div>
              <div className="flex items-center gap-2 text-emerald-400">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">+23% vs last week</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Level Progress */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Level Progress</CardTitle>
            <CardDescription className="text-muted-foreground">Your journey to Expert</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-violet-500 to-primary flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-white">Pro</span>
              </div>
              <p className="text-muted-foreground">Current Level</p>
            </div>

            <div className="space-y-4">
              {[
                { level: "Beginner", points: 0, achieved: true },
                { level: "Intermediate", points: 200, achieved: true },
                { level: "Pro", points: 500, achieved: true, current: true },
                { level: "Expert", points: 1000, achieved: false },
              ].map((level, i) => (
                <div key={level.level} className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${level.achieved ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"} ${level.current ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}`}
                  >
                    {level.achieved ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs">{i + 1}</span>}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${level.current ? "text-primary" : "text-foreground"}`}>
                      {level.level}
                    </p>
                    <p className="text-xs text-muted-foreground">{level.points} points</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progress to Expert</span>
                <span className="font-medium text-foreground">{totalPoints}/1000</span>
              </div>
              <Progress value={(totalPoints / 1000) * 100} className="h-3" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Courses Tabs */}
      <Card className="bg-card border-border">
        <Tabs defaultValue="in-progress">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground">My Courses</CardTitle>
              <TabsList className="bg-muted">
                <TabsTrigger value="in-progress">In Progress ({inProgress.length})</TabsTrigger>
                <TabsTrigger value="completed">Completed ({completed.length})</TabsTrigger>
              </TabsList>
            </div>
          </CardHeader>
          <CardContent>
            <TabsContent value="in-progress" className="space-y-4 mt-0">
              {inProgress.map((progress) => {
                const course = getCourseDetails(progress.courseId)
                if (!course) return null
                return (
                  <div
                    key={progress.courseId}
                    className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="w-20 h-14 rounded-lg bg-gradient-to-br from-primary/30 to-chart-2/30 flex items-center justify-center overflow-hidden">
                      <img
                        src={course.thumbnail || `/placeholder.svg?height=56&width=80&query=${course.title}`}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{course.title}</h4>
                      <p className="text-sm text-muted-foreground">{course.category}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <Progress value={progress.progress} className="flex-1 h-2" />
                        <span className="text-sm font-medium text-foreground">{progress.progress}%</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-amber-400 mb-2">
                        <Zap className="w-4 h-4" />
                        <span className="font-medium">{progress.earnedPoints} pts</span>
                      </div>
                      <Button size="sm">
                        <Play className="w-4 h-4 mr-1" />
                        Continue
                      </Button>
                    </div>
                  </div>
                )
              })}
            </TabsContent>
            <TabsContent value="completed" className="space-y-4 mt-0">
              {completed.map((progress) => {
                const course = getCourseDetails(progress.courseId)
                if (!course) return null
                return (
                  <div
                    key={progress.courseId}
                    className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="w-20 h-14 rounded-lg bg-gradient-to-br from-emerald-500/30 to-chart-2/30 flex items-center justify-center overflow-hidden relative">
                      <img
                        src={course.thumbnail || `/placeholder.svg?height=56&width=80&query=${course.title}`}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{course.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        Completed on {new Date(progress.completedAt!).toLocaleDateString()}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                          Score: {progress.score}%
                        </Badge>
                        {progress.badges.map((badge) => (
                          <Badge key={badge} variant="secondary" className="bg-primary/20 text-primary">
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-amber-400 mb-2">
                        <Zap className="w-4 h-4" />
                        <span className="font-medium">{progress.earnedPoints} pts</span>
                      </div>
                      <Button size="sm" variant="outline" className="border-border bg-transparent">
                        <Award className="w-4 h-4 mr-1" />
                        Certificate
                      </Button>
                    </div>
                  </div>
                )
              })}
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>

      {/* Badges */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Badges & Achievements</CardTitle>
          <CardDescription className="text-muted-foreground">
            Collect badges by completing challenges and reaching milestones
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {badges.map((badge) => {
              const Icon = badge.icon
              return (
                <div
                  key={badge.id}
                  className={`text-center p-4 rounded-lg transition-all ${badge.earned ? "bg-primary/10 border border-primary/30" : "bg-muted/50 opacity-50"}`}
                >
                  <div
                    className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3 ${badge.earned ? "bg-primary/20" : "bg-muted"}`}
                  >
                    <Icon className={`w-8 h-8 ${badge.earned ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <h4 className={`font-medium text-sm ${badge.earned ? "text-foreground" : "text-muted-foreground"}`}>
                    {badge.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
