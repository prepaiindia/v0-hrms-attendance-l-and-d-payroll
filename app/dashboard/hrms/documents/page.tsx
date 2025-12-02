"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  Upload,
  FileText,
  File,
  FileSpreadsheet,
  FileImage,
  FolderOpen,
  Download,
  Eye,
  Trash2,
  Filter,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"

const documentCategories = [
  { name: "Offer Letters", count: 156, icon: FileText, color: "text-primary" },
  { name: "ID Proofs", count: 312, icon: FileImage, color: "text-chart-2" },
  { name: "Contracts", count: 156, icon: File, color: "text-chart-3" },
  { name: "Tax Documents", count: 89, icon: FileSpreadsheet, color: "text-chart-4" },
  { name: "Certificates", count: 234, icon: FileText, color: "text-chart-5" },
  { name: "Others", count: 67, icon: FolderOpen, color: "text-muted-foreground" },
]

const recentDocuments = [
  {
    id: "1",
    name: "David_Kim_Offer_Letter.pdf",
    type: "Offer Letter",
    employee: "David Kim",
    uploadedAt: "2024-12-01",
    size: "245 KB",
    status: "verified",
  },
  {
    id: "2",
    name: "Priya_Sharma_Passport.pdf",
    type: "ID Proof",
    employee: "Priya Sharma",
    uploadedAt: "2024-11-28",
    size: "1.2 MB",
    status: "pending",
  },
  {
    id: "3",
    name: "James_Wilson_Contract.pdf",
    type: "Contract",
    employee: "James Wilson",
    uploadedAt: "2024-11-25",
    size: "456 KB",
    status: "verified",
  },
  {
    id: "4",
    name: "Form16_2024_EMP004.pdf",
    type: "Tax Document",
    employee: "David Kim",
    uploadedAt: "2024-11-20",
    size: "189 KB",
    status: "verified",
  },
  {
    id: "5",
    name: "AWS_Certificate_Robert.pdf",
    type: "Certificate",
    employee: "Robert Martinez",
    uploadedAt: "2024-11-18",
    size: "567 KB",
    status: "pending",
  },
]

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredDocs = recentDocuments.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.type.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle2 className="w-4 h-4 text-success" />
      case "pending":
        return <Clock className="w-4 h-4 text-warning" />
      default:
        return <AlertCircle className="w-4 h-4 text-muted-foreground" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Document Vault</h1>
          <p className="text-muted-foreground">Securely manage employee documents</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Upload className="w-4 h-4 mr-2" />
          Upload Document
        </Button>
      </div>

      {/* Storage Stats */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-card-foreground">Storage Usage</h3>
              <p className="text-sm text-muted-foreground">2.4 GB of 10 GB used</p>
            </div>
            <div className="flex-1 max-w-md">
              <Progress value={24} className="h-3" />
            </div>
            <div className="text-sm text-muted-foreground">1,014 total documents</div>
          </div>
        </CardContent>
      </Card>

      {/* Document Categories */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {documentCategories.map((category) => {
          const Icon = category.icon
          return (
            <Card
              key={category.name}
              className="bg-card border-border hover:border-primary/50 cursor-pointer transition-colors"
            >
              <CardContent className="p-4 text-center">
                <Icon className={`w-8 h-8 mx-auto mb-2 ${category.color}`} />
                <div className="font-medium text-card-foreground">{category.count}</div>
                <div className="text-xs text-muted-foreground">{category.name}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Search and Filter */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input border-border text-foreground"
              />
            </div>
            <Button variant="outline" className="border-border text-foreground hover:bg-accent bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Documents */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Recent Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-card-foreground">{doc.name}</div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{doc.employee}</span>
                      <span>•</span>
                      <span>{doc.type}</span>
                      <span>•</span>
                      <span>{doc.size}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(doc.status)}
                    <span className="text-sm text-muted-foreground capitalize">{doc.status}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">{new Date(doc.uploadedAt).toLocaleDateString()}</div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
