"use client"

import { useState } from "react"
import { certificates } from "@/lib/dummy-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Award, Download, ExternalLink, Search, Shield, CheckCircle2, QrCode, Hash, Calendar } from "lucide-react"

// Extended certificates for demo
const allCertificates = [
  ...certificates,
  {
    id: "2",
    courseId: "2",
    courseName: "Leadership Excellence",
    employeeId: "EMP004",
    employeeName: "David Kim",
    issuedAt: "2024-09-15",
    certificateNumber: "CERT-2024-LE-00123",
    qrCode: "https://verify.acmecorp.com/CERT-2024-LE-00123",
    skills: ["Leadership", "Communication", "Team Management"],
    instructor: "Dr. John Maxwell",
    verificationUrl: "https://verify.acmecorp.com/CERT-2024-LE-00123",
  },
  {
    id: "3",
    courseId: "3",
    courseName: "AWS Cloud Practitioner",
    employeeId: "EMP004",
    employeeName: "David Kim",
    issuedAt: "2024-08-01",
    certificateNumber: "CERT-2024-AWS-00789",
    qrCode: "https://verify.acmecorp.com/CERT-2024-AWS-00789",
    skills: ["AWS", "Cloud", "Infrastructure"],
    instructor: "AWS Training Team",
    verificationUrl: "https://verify.acmecorp.com/CERT-2024-AWS-00789",
  },
]

export default function CertificatesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCertificate, setSelectedCertificate] = useState<(typeof allCertificates)[0] | null>(null)
  const [verificationCode, setVerificationCode] = useState("")
  const [verificationResult, setVerificationResult] = useState<"valid" | "invalid" | null>(null)

  const userCertificates = allCertificates.filter((c) => c.employeeId === "EMP004")

  const handleVerify = () => {
    const found = allCertificates.find((c) => c.certificateNumber === verificationCode)
    setVerificationResult(found ? "valid" : "invalid")
  }

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Certificates</p>
                <p className="text-3xl font-bold text-primary">{userCertificates.length}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border-emerald-500/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Skills Certified</p>
                <p className="text-3xl font-bold text-emerald-400">
                  {new Set(userCertificates.flatMap((c) => c.skills)).size}
                </p>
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
                <p className="text-sm text-muted-foreground">Blockchain Verified</p>
                <p className="text-3xl font-bold text-violet-400">{userCertificates.length}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-violet-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Certificates List */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">My Certificates</CardTitle>
              <CardDescription className="text-muted-foreground">
                Verified digital credentials for completed courses
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {userCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className="p-4 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-amber-500/30 to-primary/30 flex items-center justify-center flex-shrink-0">
                      <Award className="w-8 h-8 text-amber-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground">{cert.courseName}</h3>
                      <p className="text-sm text-muted-foreground">Instructor: {cert.instructor}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Issued: {new Date(cert.issuedAt).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Hash className="w-3 h-3" />
                          {cert.certificateNumber}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {cert.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="bg-primary/20 text-primary text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline" onClick={() => setSelectedCertificate(cert)}>
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl bg-card border-border">
                          <DialogHeader>
                            <DialogTitle className="text-foreground">Certificate of Completion</DialogTitle>
                            <DialogDescription className="text-muted-foreground">
                              Blockchain-verified digital credential
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-6">
                            {/* Certificate Preview */}
                            <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl p-8 border border-amber-500/30 overflow-hidden">
                              {/* Decorative elements */}
                              <div className="absolute top-0 left-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl" />
                              <div className="absolute bottom-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />

                              <div className="relative text-center">
                                <div className="flex items-center justify-center gap-2 mb-6">
                                  <Award className="w-8 h-8 text-amber-400" />
                                  <span className="text-xl font-bold text-amber-400">ACME CORP</span>
                                </div>

                                <h2 className="text-3xl font-bold text-white mb-2">Certificate of Completion</h2>
                                <p className="text-slate-400 mb-8">This is to certify that</p>

                                <p className="text-2xl font-semibold text-white mb-2">{cert.employeeName}</p>
                                <p className="text-slate-400 mb-8">has successfully completed</p>

                                <p className="text-xl font-bold text-primary mb-8">{cert.courseName}</p>

                                <div className="flex items-center justify-center gap-8 mb-8">
                                  <div className="text-left">
                                    <p className="text-xs text-slate-500">Date Issued</p>
                                    <p className="text-sm text-white">
                                      {new Date(cert.issuedAt).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                      })}
                                    </p>
                                  </div>
                                  <div className="text-left">
                                    <p className="text-xs text-slate-500">Instructor</p>
                                    <p className="text-sm text-white">{cert.instructor}</p>
                                  </div>
                                </div>

                                <div className="flex items-center justify-center gap-4">
                                  <div className="w-24 h-24 bg-white rounded-lg p-2">
                                    <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMSAyMSI+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTAgMGg3djdIMHptMTQgMGg3djdoLTd6TTAgMTRoN3Y3SDB6bTIgMmgzdjNoLTN6bTAtMTJoM3YzaC0zem0xNCAwaDN2M2gtM3ptMCAxNGgzdjNoLTN6bTIgMGgxdjFoLTF6Ii8+PC9zdmc+')] bg-contain" />
                                  </div>
                                  <div className="text-left">
                                    <p className="text-xs text-slate-500">Verification ID</p>
                                    <p className="text-sm text-white font-mono">{cert.certificateNumber}</p>
                                    <div className="flex items-center gap-1 mt-1 text-emerald-400">
                                      <Shield className="w-3 h-3" />
                                      <span className="text-xs">Blockchain Verified</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex justify-between">
                              <Button variant="outline" className="border-border bg-transparent">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                Verify Online
                              </Button>
                              <Button>
                                <Download className="w-4 h-4 mr-2" />
                                Download PDF
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button size="sm" variant="ghost">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Verification Panel */}
        <div className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Verify Certificate
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Enter a certificate ID to verify its authenticity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="CERT-2024-XX-00000"
                  value={verificationCode}
                  onChange={(e) => {
                    setVerificationCode(e.target.value)
                    setVerificationResult(null)
                  }}
                  className="pl-10 bg-background border-input font-mono"
                />
              </div>
              <Button className="w-full" onClick={handleVerify} disabled={!verificationCode}>
                <Search className="w-4 h-4 mr-2" />
                Verify Certificate
              </Button>

              {verificationResult && (
                <div
                  className={`p-4 rounded-lg ${verificationResult === "valid" ? "bg-emerald-500/20 border border-emerald-500/30" : "bg-destructive/20 border border-destructive/30"}`}
                >
                  <div className="flex items-center gap-2">
                    {verificationResult === "valid" ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        <span className="font-medium text-emerald-400">Certificate Verified</span>
                      </>
                    ) : (
                      <>
                        <Shield className="w-5 h-5 text-destructive" />
                        <span className="font-medium text-destructive">Certificate Not Found</span>
                      </>
                    )}
                  </div>
                  {verificationResult === "valid" && (
                    <p className="text-sm text-muted-foreground mt-2">
                      This certificate is authentic and was issued by ACME Corp Learning Academy.
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Certificate Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <QrCode className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">Unique QR Code</p>
                  <p className="text-xs text-muted-foreground">
                    Each certificate has a scannable QR for instant verification
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Hash className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">Blockchain Hash</p>
                  <p className="text-xs text-muted-foreground">Immutable record stored on blockchain</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">Tamper-Proof</p>
                  <p className="text-xs text-muted-foreground">Cryptographically secured against modifications</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
