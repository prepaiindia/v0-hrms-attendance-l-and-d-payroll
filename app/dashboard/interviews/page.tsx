"use client"

import { useState } from "react"
import { candidates, aiInterviews } from "@/lib/dummy-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Plus,
  MoreVertical,
  Brain,
  Video,
  Calendar,
  Mail,
  Phone,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  Users,
  UserCheck,
  Sparkles,
} from "lucide-react"

const statusColors: Record<string, string> = {
  new: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  screening: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  ai_interview: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  hr_review: "bg-primary/20 text-primary border-primary/30",
  shortlisted: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  rejected: "bg-destructive/20 text-destructive border-destructive/30",
  hired: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
}

const statusLabels: Record<string, string> = {
  new: "New Application",
  screening: "Screening",
  ai_interview: "AI Interview",
  hr_review: "HR Review",
  shortlisted: "Shortlisted",
  rejected: "Rejected",
  hired: "Hired",
}

export default function InterviewsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCandidate, setSelectedCandidate] = useState<(typeof candidates)[0] | null>(null)

  const filteredCandidates = candidates.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const stats = {
    total: candidates.length,
    new: candidates.filter((c) => c.status === "new").length,
    inProgress: candidates.filter((c) => ["screening", "ai_interview", "hr_review"].includes(c.status)).length,
    shortlisted: candidates.filter((c) => c.status === "shortlisted").length,
    hired: candidates.filter((c) => c.status === "hired").length,
  }

  const getAIInterview = (candidateId: string) => aiInterviews.find((i) => i.candidateId === candidateId)

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Candidates</p>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              </div>
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">New Applications</p>
                <p className="text-2xl font-bold text-blue-400">{stats.new}</p>
              </div>
              <Plus className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold text-amber-400">{stats.inProgress}</p>
              </div>
              <Clock className="w-8 h-8 text-amber-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Shortlisted</p>
                <p className="text-2xl font-bold text-emerald-400">{stats.shortlisted}</p>
              </div>
              <UserCheck className="w-8 h-8 text-emerald-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Hired</p>
                <p className="text-2xl font-bold text-primary">{stats.hired}</p>
              </div>
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pipeline View */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-foreground">Hiring Pipeline</CardTitle>
              <CardDescription className="text-muted-foreground">
                Track candidates through the recruitment process
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search candidates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background border-input"
                />
              </div>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Candidate
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="bg-muted mb-4">
              <TabsTrigger value="all">All ({candidates.length})</TabsTrigger>
              <TabsTrigger value="new">New ({stats.new})</TabsTrigger>
              <TabsTrigger value="interview">
                AI Interview ({candidates.filter((c) => c.status === "ai_interview").length})
              </TabsTrigger>
              <TabsTrigger value="shortlisted">Shortlisted ({stats.shortlisted})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
              <div className="space-y-3">
                {filteredCandidates.map((candidate) => {
                  const interview = getAIInterview(candidate.id)
                  return (
                    <div
                      key={candidate.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={`/.jpg?height=48&width=48&query=${candidate.name} professional`}
                        />
                        <AvatarFallback className="bg-primary/20 text-primary">
                          {candidate.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-foreground">{candidate.name}</h3>
                          <Badge className={statusColors[candidate.status]}>{statusLabels[candidate.status]}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {candidate.position} • {candidate.department}
                        </p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {candidate.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            Applied: {new Date(candidate.appliedDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      {candidate.aiScore && (
                        <div className="text-center px-4">
                          <div
                            className={`text-2xl font-bold ${candidate.aiScore >= 80 ? "text-emerald-400" : candidate.aiScore >= 60 ? "text-amber-400" : "text-destructive"}`}
                          >
                            {candidate.aiScore}
                          </div>
                          <p className="text-xs text-muted-foreground">AI Score</p>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        {candidate.status === "new" && (
                          <Button size="sm">
                            <Brain className="w-4 h-4 mr-1" />
                            Schedule AI Interview
                          </Button>
                        )}
                        {candidate.status === "ai_interview" && interview?.status === "completed" && (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline" onClick={() => setSelectedCandidate(candidate)}>
                                View Report
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-3xl bg-card border-border">
                              <AIInterviewReport interview={interview} candidate={candidate} />
                            </DialogContent>
                          </Dialog>
                        )}
                        {candidate.status === "shortlisted" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-emerald-500/50 text-emerald-400 bg-transparent"
                          >
                            <Video className="w-4 h-4 mr-1" />
                            Schedule HR Round
                          </Button>
                        )}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button size="icon" variant="ghost">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-popover border-border">
                            <DropdownMenuItem>
                              <FileText className="w-4 h-4 mr-2" />
                              View Resume
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Mail className="w-4 h-4 mr-2" />
                              Send Email
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Phone className="w-4 h-4 mr-2" />
                              Call Candidate
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="bg-border" />
                            <DropdownMenuItem>
                              <ArrowRight className="w-4 h-4 mr-2" />
                              Move to Next Stage
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  )
                })}
              </div>
            </TabsContent>

            <TabsContent value="new" className="mt-0">
              <div className="space-y-3">
                {filteredCandidates
                  .filter((c) => c.status === "new")
                  .map((candidate) => (
                    <div
                      key={candidate.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border bg-muted/30"
                    >
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-blue-500/20 text-blue-400">
                          {candidate.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{candidate.name}</h3>
                        <p className="text-sm text-muted-foreground">{candidate.position}</p>
                      </div>
                      <Button size="sm">
                        <Brain className="w-4 h-4 mr-1" />
                        Start AI Interview
                      </Button>
                    </div>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="interview" className="mt-0">
              <div className="space-y-3">
                {filteredCandidates
                  .filter((c) => c.status === "ai_interview")
                  .map((candidate) => {
                    const interview = getAIInterview(candidate.id)
                    return (
                      <div
                        key={candidate.id}
                        className="flex items-center gap-4 p-4 rounded-lg border border-violet-500/30 bg-violet-500/10"
                      >
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-violet-500/20 text-violet-400">
                            {candidate.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-medium text-foreground">{candidate.name}</h3>
                          <p className="text-sm text-muted-foreground">{candidate.position}</p>
                        </div>
                        {interview && (
                          <div className="text-center">
                            <p className="text-2xl font-bold text-primary">{interview.overallScore}</p>
                            <p className="text-xs text-muted-foreground">Score</p>
                          </div>
                        )}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" onClick={() => setSelectedCandidate(candidate)}>
                              View AI Report
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl bg-card border-border">
                            {interview && <AIInterviewReport interview={interview} candidate={candidate} />}
                          </DialogContent>
                        </Dialog>
                      </div>
                    )
                  })}
              </div>
            </TabsContent>

            <TabsContent value="shortlisted" className="mt-0">
              <div className="space-y-3">
                {filteredCandidates
                  .filter((c) => c.status === "shortlisted")
                  .map((candidate) => (
                    <div
                      key={candidate.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10"
                    >
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-emerald-500/20 text-emerald-400">
                          {candidate.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{candidate.name}</h3>
                        <p className="text-sm text-muted-foreground">{candidate.position}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-emerald-400">{candidate.aiScore}</p>
                        <p className="text-xs text-muted-foreground">AI Score</p>
                      </div>
                      <Button size="sm">
                        <CheckCircle2 className="w-4 h-4 mr-1" />
                        Make Offer
                      </Button>
                    </div>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

function AIInterviewReport({
  interview,
  candidate,
}: {
  interview: (typeof aiInterviews)[0]
  candidate: (typeof candidates)[0]
}) {
  const getRecommendationColor = (rec: string) => {
    switch (rec) {
      case "strong_hire":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
      case "hire":
        return "bg-primary/20 text-primary border-primary/30"
      case "maybe":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30"
      case "no_hire":
        return "bg-destructive/20 text-destructive border-destructive/30"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getRecommendationLabel = (rec: string) => {
    switch (rec) {
      case "strong_hire":
        return "Strong Hire"
      case "hire":
        return "Hire"
      case "maybe":
        return "Maybe"
      case "no_hire":
        return "No Hire"
      default:
        return rec
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-foreground flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          AI Interview Report
        </DialogTitle>
        <DialogDescription className="text-muted-foreground">
          Automated assessment for {candidate.name} - {candidate.position}
        </DialogDescription>
      </DialogHeader>
      <div className="space-y-6">
        {/* Overall Score */}
        <div className="flex items-center justify-between p-6 rounded-xl bg-gradient-to-r from-primary/20 to-chart-2/20 border border-primary/30">
          <div>
            <p className="text-muted-foreground mb-1">Overall Score</p>
            <div className="flex items-center gap-3">
              <span className="text-5xl font-bold text-foreground">{interview.overallScore}</span>
              <span className="text-2xl text-muted-foreground">/100</span>
            </div>
          </div>
          <Badge className={`text-lg px-4 py-2 ${getRecommendationColor(interview.recommendation || "")}`}>
            {getRecommendationLabel(interview.recommendation || "")}
          </Badge>
        </div>

        {/* Score Breakdown */}
        <div>
          <h4 className="font-medium text-foreground mb-4">Score Breakdown</h4>
          <div className="grid grid-cols-5 gap-3">
            {interview.scores &&
              Object.entries(interview.scores).map(([key, value]) => (
                <div key={key} className="text-center p-4 rounded-lg bg-muted/50 border border-border">
                  <div
                    className={`text-2xl font-bold ${value >= 80 ? "text-emerald-400" : value >= 60 ? "text-amber-400" : "text-destructive"}`}
                  >
                    {value}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 capitalize">
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </p>
                </div>
              ))}
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <h4 className="font-medium text-emerald-400 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Strengths
            </h4>
            <ul className="space-y-2">
              {interview.strengths?.map((s, i) => (
                <li key={i} className="text-sm text-foreground flex items-start gap-2">
                  <span className="text-emerald-400">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <h4 className="font-medium text-amber-400 mb-3 flex items-center gap-2">
              <XCircle className="w-4 h-4" />
              Areas for Improvement
            </h4>
            <ul className="space-y-2">
              {interview.weaknesses?.map((w, i) => (
                <li key={i} className="text-sm text-foreground flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interview Details */}
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {interview.completedAt ? new Date(interview.completedAt).toLocaleDateString() : "Pending"}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            Duration: {interview.duration} mins
          </span>
          <span className="flex items-center gap-1">
            <Video className="w-4 h-4" />
            Recording Available
          </span>
        </div>

        {/* Actions */}
        <div className="flex justify-between pt-4 border-t border-border">
          <Button variant="outline" className="border-border bg-transparent">
            <Video className="w-4 h-4 mr-2" />
            Watch Recording
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border-destructive/50 text-destructive hover:bg-destructive/10 bg-transparent"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Reject
            </Button>
            <Button>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Shortlist Candidate
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
