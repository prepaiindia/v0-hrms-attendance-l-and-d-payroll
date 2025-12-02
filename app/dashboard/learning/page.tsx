"use client"

import { useState } from "react"
import { courses, courseProgress } from "@/lib/dummy-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Search, Clock, Users, Play, BookOpen, Award, Zap, TrendingUp, CheckCircle2 } from "lucide-react"

const categories = ["All", "Frontend Development", "Cloud Computing", "Soft Skills", "Data Science", "Leadership"]

const levelColors = {
  beginner: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  intermediate: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  advanced: "bg-rose-500/20 text-rose-400 border-rose-500/30",
  expert: "bg-violet-500/20 text-violet-400 border-violet-500/30",
}

export default function LearningPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedCourse, setSelectedCourse] = useState<(typeof courses)[0] | null>(null)

  const userProgress = courseProgress.filter((p) => p.employeeId === "EMP004")
  const totalPoints = userProgress.reduce((sum, p) => sum + p.earnedPoints, 0)
  const completedCourses = userProgress.filter((p) => p.status === "completed").length
  const inProgressCourses = userProgress.filter((p) => p.status === "in_progress").length

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getCourseProgress = (courseId: string) => {
    return userProgress.find((p) => p.courseId === courseId)
  }

  return (
    <div className="space-y-6">
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Points</p>
                <p className="text-3xl font-bold text-primary">{totalPoints}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border-emerald-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-3xl font-bold text-emerald-400">{completedCourses}</p>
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
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-3xl font-bold text-amber-400">{inProgressCourses}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-violet-500/20 to-violet-500/5 border-violet-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Level</p>
                <p className="text-3xl font-bold text-violet-400">Pro</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center">
                <Award className="w-6 h-6 text-violet-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background border-input"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "" : "border-border text-foreground hover:bg-accent"}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => {
          const progress = getCourseProgress(course.id)
          return (
            <Card
              key={course.id}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden group"
            >
              <div className="relative h-40 bg-gradient-to-br from-primary/30 to-chart-2/30 overflow-hidden">
                <img
                  src={course.thumbnail || `/placeholder.svg?height=160&width=320&query=${course.title}`}
                  alt={course.title}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <Badge className={`absolute top-3 right-3 ${levelColors[course.level]}`}>
                  {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                </Badge>
                {progress && (
                  <div className="absolute bottom-3 left-3 right-3">
                    <Progress value={progress.progress} className="h-2 bg-background/50" />
                    <p className="text-xs text-foreground mt-1">{progress.progress}% complete</p>
                  </div>
                )}
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-foreground line-clamp-1">{course.title}</CardTitle>
                <CardDescription className="line-clamp-2 text-muted-foreground">{course.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {course.modules} modules
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {course.enrolledCount}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span className="text-sm font-medium text-amber-400">{course.points} pts</span>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" onClick={() => setSelectedCourse(course)}>
                        <Play className="w-4 h-4 mr-1" />
                        {progress ? "Continue" : "Start"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl bg-card border-border">
                      <DialogHeader>
                        <DialogTitle className="text-foreground">{course.title}</DialogTitle>
                        <DialogDescription className="text-muted-foreground">{course.description}</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <Play className="w-16 h-16 text-primary mx-auto mb-2" />
                            <p className="text-muted-foreground">Click to start course preview</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-muted/50 rounded-lg p-4">
                            <p className="text-sm text-muted-foreground">Instructor</p>
                            <p className="font-medium text-foreground">{course.instructor}</p>
                          </div>
                          <div className="bg-muted/50 rounded-lg p-4">
                            <p className="text-sm text-muted-foreground">Duration</p>
                            <p className="font-medium text-foreground">{course.duration}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Skills you'll gain</p>
                          <div className="flex flex-wrap gap-2">
                            {course.skills.map((skill) => (
                              <Badge key={skill} variant="secondary" className="bg-primary/20 text-primary">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button className="w-full">
                          <Play className="w-4 h-4 mr-2" />
                          {progress ? "Continue Learning" : "Enroll Now"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
