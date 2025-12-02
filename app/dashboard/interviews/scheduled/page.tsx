"use client"
import { aiInterviews } from "@/lib/dummy-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Video, Brain, Play, XCircle, Link2 } from "lucide-react"

// Extended scheduled interviews
const scheduledInterviews = [
  {
    id: "3",
    candidateId: "4",
    candidateName: "Sophia Garcia",
    position: "UX Designer",
    scheduledAt: "2024-12-04T09:00:00",
    status: "scheduled",
    interviewLink: "https://interview.acmecorp.com/session/xyz123",
  },
  {
    id: "4",
    candidateId: "2",
    candidateName: "Jennifer Lee",
    position: "Product Manager",
    scheduledAt: "2024-12-04T14:00:00",
    status: "scheduled",
    interviewLink: "https://interview.acmecorp.com/session/abc456",
  },
  {
    id: "5",
    candidateId: "5",
    candidateName: "Ryan Peters",
    position: "Backend Developer",
    scheduledAt: "2024-12-05T10:30:00",
    status: "scheduled",
    interviewLink: "https://interview.acmecorp.com/session/def789",
  },
]

const completedInterviews = aiInterviews.filter((i) => i.status === "completed")

export default function ScheduledInterviewsPage() {
  const today = new Date()
  const todayInterviews = scheduledInterviews.filter((i) => {
    const interviewDate = new Date(i.scheduledAt)
    return interviewDate.toDateString() === today.toDateString()
  })

  const upcomingInterviews = scheduledInterviews.filter((i) => {
    const interviewDate = new Date(i.scheduledAt)
    return interviewDate > today && interviewDate.toDateString() !== today.toDateString()
  })

  return (
    <div className="space-y-6">
      {/* Today's Interviews */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Today's AI Interviews
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                {today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
              </CardDescription>
            </div>
            <Badge className="bg-primary/20 text-primary border-primary/30">{todayInterviews.length} scheduled</Badge>
          </div>
        </CardHeader>
        <CardContent>
          {todayInterviews.length > 0 ? (
            <div className="space-y-4">
              {todayInterviews.map((interview) => (
                <div
                  key={interview.id}
                  className="flex items-center gap-4 p-4 rounded-lg border border-primary/30 bg-primary/10"
                >
                  <Avatar className="w-12 h-12">
                    <AvatarImage
                      src={`/.jpg?height=48&width=48&query=${interview.candidateName}`}
                    />
                    <AvatarFallback className="bg-primary/20 text-primary">
                      {interview.candidateName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{interview.candidateName}</h3>
                    <p className="text-sm text-muted-foreground">{interview.position}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {new Date(interview.scheduledAt).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" className="border-border bg-transparent">
                      <Link2 className="w-4 h-4 mr-1" />
                      Copy Link
                    </Button>
                    <Button size="sm">
                      <Play className="w-4 h-4 mr-1" />
                      Start Interview
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Brain className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No interviews scheduled for today</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upcoming */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Upcoming Interviews</CardTitle>
          <CardDescription className="text-muted-foreground">AI interviews scheduled for this week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingInterviews.map((interview) => (
              <div
                key={interview.id}
                className="flex items-center gap-4 p-4 rounded-lg border border-border bg-muted/30"
              >
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    {interview.candidateName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">{interview.candidateName}</h3>
                  <p className="text-sm text-muted-foreground">{interview.position}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="text-foreground">
                    {new Date(interview.scheduledAt).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-muted-foreground">
                    {new Date(interview.scheduledAt).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </p>
                </div>
                <Button size="sm" variant="ghost">
                  <XCircle className="w-4 h-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recently Completed */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Recently Completed</CardTitle>
          <CardDescription className="text-muted-foreground">AI interview results awaiting review</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {completedInterviews.map((interview) => (
              <div
                key={interview.id}
                className="flex items-center gap-4 p-4 rounded-lg border border-border bg-muted/30"
              >
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-emerald-500/20 text-emerald-400">
                    {interview.candidateName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">{interview.candidateName}</h3>
                  <p className="text-sm text-muted-foreground">{interview.position}</p>
                </div>
                <div className="text-center px-4">
                  <p
                    className={`text-2xl font-bold ${(interview.overallScore || 0) >= 80 ? "text-emerald-400" : "text-amber-400"}`}
                  >
                    {interview.overallScore}
                  </p>
                  <p className="text-xs text-muted-foreground">Score</p>
                </div>
                <Badge
                  className={
                    interview.recommendation === "strong_hire"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : interview.recommendation === "hire"
                        ? "bg-primary/20 text-primary"
                        : "bg-amber-500/20 text-amber-400"
                  }
                >
                  {interview.recommendation?.replace("_", " ").toUpperCase()}
                </Badge>
                <Button size="sm" variant="outline">
                  <Video className="w-4 h-4 mr-1" />
                  Watch
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
