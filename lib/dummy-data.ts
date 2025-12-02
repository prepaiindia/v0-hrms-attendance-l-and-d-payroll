// Dummy data for HRMS prototype

export type UserRole = "super_admin" | "hr_admin" | "manager" | "employee"

export interface User {
  id: string
  email: string
  password: string
  name: string
  role: UserRole
  avatar: string
  department: string
  designation: string
  employeeId: string
  joiningDate: string
  phone: string
  reportingTo?: string
}

export interface Employee {
  id: string
  employeeId: string
  name: string
  email: string
  phone: string
  department: string
  designation: string
  joiningDate: string
  status: "active" | "inactive" | "on_leave" | "terminated"
  avatar: string
  salary: number
  bankAccount: string
  panNumber: string
  aadharNumber: string
  address: string
  emergencyContact: string
  reportingTo: string
  skills: string[]
  documents: Document[]
}

export interface Document {
  id: string
  name: string
  type: string
  uploadedAt: string
  size: string
}

export interface AttendanceRecord {
  id: string
  employeeId: string
  employeeName: string
  date: string
  checkIn: string
  checkOut: string
  status: "present" | "absent" | "half_day" | "late" | "on_leave"
  method: "biometric" | "face" | "geo" | "manual"
  location?: { lat: number; lng: number; address: string }
  workHours: number
}

export interface LeaveRequest {
  id: string
  employeeId: string
  employeeName: string
  type: "sick" | "casual" | "earned" | "maternity" | "paternity" | "unpaid"
  startDate: string
  endDate: string
  days: number
  reason: string
  status: "pending" | "approved" | "rejected"
  appliedOn: string
  approvedBy?: string
}

export interface Course {
  id: string
  title: string
  description: string
  category: string
  duration: string
  modules: number
  enrolledCount: number
  completionRate: number
  instructor: string
  thumbnail: string
  skills: string[]
  level: "beginner" | "intermediate" | "advanced" | "expert"
  points: number
}

export interface CourseProgress {
  courseId: string
  courseName: string
  employeeId: string
  progress: number
  score: number
  startedAt: string
  completedAt?: string
  status: "in_progress" | "completed" | "not_started"
  earnedPoints: number
  badges: string[]
}

export interface Certificate {
  id: string
  courseId: string
  courseName: string
  employeeId: string
  employeeName: string
  issuedAt: string
  validUntil?: string
  certificateNumber: string
  qrCode: string
  skills: string[]
  instructor: string
  verificationUrl: string
}

export interface Candidate {
  id: string
  name: string
  email: string
  phone: string
  position: string
  department: string
  resumeUrl: string
  status: "new" | "screening" | "ai_interview" | "hr_review" | "shortlisted" | "rejected" | "hired"
  appliedDate: string
  aiScore?: number
  interviewDate?: string
  notes: string
}

export interface AIInterview {
  id: string
  candidateId: string
  candidateName: string
  position: string
  scheduledAt: string
  completedAt?: string
  status: "scheduled" | "in_progress" | "completed" | "cancelled"
  duration?: number
  overallScore?: number
  scores?: {
    communication: number
    technical: number
    confidence: number
    problemSolving: number
    cultureFit: number
  }
  strengths?: string[]
  weaknesses?: string[]
  recommendation?: "strong_hire" | "hire" | "maybe" | "no_hire"
  videoUrl?: string
}

export interface PayrollRecord {
  id: string
  employeeId: string
  employeeName: string
  month: string
  year: number
  basicSalary: number
  hra: number
  lta: number
  specialAllowance: number
  incentives: number
  overtime: number
  grossSalary: number
  pf: number
  esi: number
  professionalTax: number
  incomeTax: number
  otherDeductions: number
  totalDeductions: number
  netSalary: number
  status: "draft" | "pending_approval" | "approved" | "processed" | "paid"
  paymentDate?: string
  payslipUrl?: string
}

export interface Reimbursement {
  id: string
  employeeId: string
  employeeName: string
  type: "travel" | "medical" | "food" | "equipment" | "other"
  amount: number
  description: string
  receiptUrl: string
  submittedAt: string
  status: "pending" | "approved" | "rejected" | "paid"
  approvedBy?: string
  approvedAt?: string
}

// Demo users with different roles
export const demoUsers: User[] = [
  {
    id: "1",
    email: "admin@acmecorp.com",
    password: "admin123",
    name: "Sarah Johnson",
    role: "super_admin",
    avatar: "/professional-woman-executive.png",
    department: "Administration",
    designation: "Super Administrator",
    employeeId: "EMP001",
    joiningDate: "2020-01-15",
    phone: "+1 555-0100",
  },
  {
    id: "2",
    email: "hr@acmecorp.com",
    password: "hr123",
    name: "Michael Chen",
    role: "hr_admin",
    avatar: "/professional-asian-man-hr.jpg",
    department: "Human Resources",
    designation: "HR Manager",
    employeeId: "EMP002",
    joiningDate: "2020-03-20",
    phone: "+1 555-0101",
  },
  {
    id: "3",
    email: "manager@acmecorp.com",
    password: "manager123",
    name: "Emily Rodriguez",
    role: "manager",
    avatar: "/professional-latina-woman-manager.jpg",
    department: "Engineering",
    designation: "Engineering Manager",
    employeeId: "EMP003",
    joiningDate: "2020-06-10",
    phone: "+1 555-0102",
  },
  {
    id: "4",
    email: "employee@acmecorp.com",
    password: "employee123",
    name: "David Kim",
    role: "employee",
    avatar: "/professional-korean-man-developer.jpg",
    department: "Engineering",
    designation: "Senior Developer",
    employeeId: "EMP004",
    joiningDate: "2021-02-01",
    phone: "+1 555-0103",
    reportingTo: "Emily Rodriguez",
  },
]

// Employee directory
export const employees: Employee[] = [
  {
    id: "1",
    employeeId: "EMP001",
    name: "Sarah Johnson",
    email: "sarah.johnson@acmecorp.com",
    phone: "+1 555-0100",
    department: "Administration",
    designation: "Super Administrator",
    joiningDate: "2020-01-15",
    status: "active",
    avatar: "/professional-woman-executive.png",
    salary: 150000,
    bankAccount: "XXXX-XXXX-1234",
    panNumber: "ABCDE1234F",
    aadharNumber: "XXXX-XXXX-5678",
    address: "123 Corporate Blvd, San Francisco, CA 94105",
    emergencyContact: "+1 555-0199",
    reportingTo: "Board of Directors",
    skills: ["Leadership", "Strategy", "Operations"],
    documents: [
      { id: "1", name: "Offer Letter.pdf", type: "offer_letter", uploadedAt: "2020-01-10", size: "245 KB" },
      { id: "2", name: "ID Proof.pdf", type: "id_proof", uploadedAt: "2020-01-10", size: "1.2 MB" },
    ],
  },
  {
    id: "2",
    employeeId: "EMP002",
    name: "Michael Chen",
    email: "michael.chen@acmecorp.com",
    phone: "+1 555-0101",
    department: "Human Resources",
    designation: "HR Manager",
    joiningDate: "2020-03-20",
    status: "active",
    avatar: "/professional-asian-man-hr.jpg",
    salary: 95000,
    bankAccount: "XXXX-XXXX-2345",
    panNumber: "FGHIJ5678K",
    aadharNumber: "XXXX-XXXX-6789",
    address: "456 HR Lane, San Francisco, CA 94106",
    emergencyContact: "+1 555-0198",
    reportingTo: "Sarah Johnson",
    skills: ["Recruitment", "Employee Relations", "Compliance", "Payroll"],
    documents: [{ id: "3", name: "Offer Letter.pdf", type: "offer_letter", uploadedAt: "2020-03-15", size: "230 KB" }],
  },
  {
    id: "3",
    employeeId: "EMP003",
    name: "Emily Rodriguez",
    email: "emily.rodriguez@acmecorp.com",
    phone: "+1 555-0102",
    department: "Engineering",
    designation: "Engineering Manager",
    joiningDate: "2020-06-10",
    status: "active",
    avatar: "/professional-latina-woman-manager.jpg",
    salary: 130000,
    bankAccount: "XXXX-XXXX-3456",
    panNumber: "KLMNO9012P",
    aadharNumber: "XXXX-XXXX-7890",
    address: "789 Tech Street, San Francisco, CA 94107",
    emergencyContact: "+1 555-0197",
    reportingTo: "Sarah Johnson",
    skills: ["Team Management", "Agile", "System Design", "Mentoring"],
    documents: [],
  },
  {
    id: "4",
    employeeId: "EMP004",
    name: "David Kim",
    email: "david.kim@acmecorp.com",
    phone: "+1 555-0103",
    department: "Engineering",
    designation: "Senior Developer",
    joiningDate: "2021-02-01",
    status: "active",
    avatar: "/professional-korean-man-developer.jpg",
    salary: 110000,
    bankAccount: "XXXX-XXXX-4567",
    panNumber: "PQRST3456U",
    aadharNumber: "XXXX-XXXX-8901",
    address: "101 Dev Road, San Francisco, CA 94108",
    emergencyContact: "+1 555-0196",
    reportingTo: "Emily Rodriguez",
    skills: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    documents: [],
  },
  {
    id: "5",
    employeeId: "EMP005",
    name: "Priya Sharma",
    email: "priya.sharma@acmecorp.com",
    phone: "+1 555-0104",
    department: "Engineering",
    designation: "Full Stack Developer",
    joiningDate: "2021-08-15",
    status: "active",
    avatar: "/professional-indian-woman-developer.jpg",
    salary: 95000,
    bankAccount: "XXXX-XXXX-5678",
    panNumber: "VWXYZ7890A",
    aadharNumber: "XXXX-XXXX-9012",
    address: "202 Code Avenue, San Francisco, CA 94109",
    emergencyContact: "+1 555-0195",
    reportingTo: "Emily Rodriguez",
    skills: ["Python", "Django", "React", "AWS"],
    documents: [],
  },
  {
    id: "6",
    employeeId: "EMP006",
    name: "James Wilson",
    email: "james.wilson@acmecorp.com",
    phone: "+1 555-0105",
    department: "Sales",
    designation: "Sales Manager",
    joiningDate: "2020-09-01",
    status: "active",
    avatar: "/professional-sales-executive.png",
    salary: 100000,
    bankAccount: "XXXX-XXXX-6789",
    panNumber: "BCDEF2345G",
    aadharNumber: "XXXX-XXXX-0123",
    address: "303 Sales Street, San Francisco, CA 94110",
    emergencyContact: "+1 555-0194",
    reportingTo: "Sarah Johnson",
    skills: ["Negotiation", "CRM", "Lead Generation", "Presentations"],
    documents: [],
  },
  {
    id: "7",
    employeeId: "EMP007",
    name: "Lisa Anderson",
    email: "lisa.anderson@acmecorp.com",
    phone: "+1 555-0106",
    department: "Finance",
    designation: "Finance Manager",
    joiningDate: "2020-04-15",
    status: "active",
    avatar: "/professional-woman-finance.png",
    salary: 105000,
    bankAccount: "XXXX-XXXX-7890",
    panNumber: "GHIJK6789L",
    aadharNumber: "XXXX-XXXX-1234",
    address: "404 Finance Lane, San Francisco, CA 94111",
    emergencyContact: "+1 555-0193",
    reportingTo: "Sarah Johnson",
    skills: ["Accounting", "Budgeting", "Financial Analysis", "Taxation"],
    documents: [],
  },
  {
    id: "8",
    employeeId: "EMP008",
    name: "Robert Martinez",
    email: "robert.martinez@acmecorp.com",
    phone: "+1 555-0107",
    department: "Engineering",
    designation: "DevOps Engineer",
    joiningDate: "2022-01-10",
    status: "on_leave",
    avatar: "/professional-hispanic-man-engineer.jpg",
    salary: 105000,
    bankAccount: "XXXX-XXXX-8901",
    panNumber: "MNOPQ0123R",
    aadharNumber: "XXXX-XXXX-2345",
    address: "505 Cloud Drive, San Francisco, CA 94112",
    emergencyContact: "+1 555-0192",
    reportingTo: "Emily Rodriguez",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD"],
    documents: [],
  },
]

// Attendance records for the past week
export const attendanceRecords: AttendanceRecord[] = [
  {
    id: "1",
    employeeId: "EMP004",
    employeeName: "David Kim",
    date: "2024-12-02",
    checkIn: "09:00",
    checkOut: "18:30",
    status: "present",
    method: "biometric",
    workHours: 9.5,
  },
  {
    id: "2",
    employeeId: "EMP004",
    employeeName: "David Kim",
    date: "2024-12-01",
    checkIn: "09:15",
    checkOut: "18:00",
    status: "late",
    method: "face",
    workHours: 8.75,
  },
  {
    id: "3",
    employeeId: "EMP004",
    employeeName: "David Kim",
    date: "2024-11-30",
    checkIn: "08:55",
    checkOut: "18:15",
    status: "present",
    method: "biometric",
    workHours: 9.33,
  },
  {
    id: "4",
    employeeId: "EMP005",
    employeeName: "Priya Sharma",
    date: "2024-12-02",
    checkIn: "08:45",
    checkOut: "17:45",
    status: "present",
    method: "face",
    workHours: 9,
  },
  {
    id: "5",
    employeeId: "EMP005",
    employeeName: "Priya Sharma",
    date: "2024-12-01",
    checkIn: "09:00",
    checkOut: "13:00",
    status: "half_day",
    method: "geo",
    location: { lat: 37.7749, lng: -122.4194, address: "Client Office, SF" },
    workHours: 4,
  },
  {
    id: "6",
    employeeId: "EMP006",
    employeeName: "James Wilson",
    date: "2024-12-02",
    checkIn: "08:30",
    checkOut: "19:00",
    status: "present",
    method: "geo",
    location: { lat: 37.7849, lng: -122.4094, address: "Downtown Office" },
    workHours: 10.5,
  },
  {
    id: "7",
    employeeId: "EMP007",
    employeeName: "Lisa Anderson",
    date: "2024-12-02",
    checkIn: "09:00",
    checkOut: "18:00",
    status: "present",
    method: "biometric",
    workHours: 9,
  },
  {
    id: "8",
    employeeId: "EMP008",
    employeeName: "Robert Martinez",
    date: "2024-12-02",
    checkIn: "",
    checkOut: "",
    status: "on_leave",
    method: "manual",
    workHours: 0,
  },
]

// Leave requests
export const leaveRequests: LeaveRequest[] = [
  {
    id: "1",
    employeeId: "EMP008",
    employeeName: "Robert Martinez",
    type: "sick",
    startDate: "2024-12-01",
    endDate: "2024-12-05",
    days: 5,
    reason: "Medical treatment",
    status: "approved",
    appliedOn: "2024-11-28",
    approvedBy: "Emily Rodriguez",
  },
  {
    id: "2",
    employeeId: "EMP005",
    employeeName: "Priya Sharma",
    type: "casual",
    startDate: "2024-12-10",
    endDate: "2024-12-12",
    days: 3,
    reason: "Family function",
    status: "pending",
    appliedOn: "2024-12-01",
  },
  {
    id: "3",
    employeeId: "EMP004",
    employeeName: "David Kim",
    type: "earned",
    startDate: "2024-12-20",
    endDate: "2024-12-31",
    days: 10,
    reason: "Year-end vacation",
    status: "pending",
    appliedOn: "2024-11-25",
  },
]

// L&D Courses
export const courses: Course[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    description: "Master advanced React patterns including compound components, render props, and hooks.",
    category: "Frontend Development",
    duration: "8 hours",
    modules: 12,
    enrolledCount: 45,
    completionRate: 78,
    instructor: "Sarah Tech",
    thumbnail: "/react-programming-course.jpg",
    skills: ["React", "JavaScript", "Design Patterns"],
    level: "advanced",
    points: 500,
  },
  {
    id: "2",
    title: "Leadership Excellence",
    description: "Develop essential leadership skills for managing high-performing teams.",
    category: "Soft Skills",
    duration: "6 hours",
    modules: 8,
    enrolledCount: 120,
    completionRate: 85,
    instructor: "Dr. John Maxwell",
    thumbnail: "/leadership-training-workshop.png",
    skills: ["Leadership", "Communication", "Team Management"],
    level: "intermediate",
    points: 400,
  },
  {
    id: "3",
    title: "AWS Cloud Practitioner",
    description: "Get certified in AWS Cloud fundamentals and best practices.",
    category: "Cloud Computing",
    duration: "12 hours",
    modules: 15,
    enrolledCount: 89,
    completionRate: 62,
    instructor: "AWS Training Team",
    thumbnail: "/aws-cloud-computing.jpg",
    skills: ["AWS", "Cloud", "Infrastructure"],
    level: "beginner",
    points: 600,
  },
  {
    id: "4",
    title: "Effective Communication",
    description: "Enhance your workplace communication skills for better collaboration.",
    category: "Soft Skills",
    duration: "4 hours",
    modules: 6,
    enrolledCount: 200,
    completionRate: 92,
    instructor: "Emma Stone",
    thumbnail: "/communication-skills.png",
    skills: ["Communication", "Presentation", "Writing"],
    level: "beginner",
    points: 200,
  },
]

// Course progress for current user
export const courseProgress: CourseProgress[] = [
  {
    courseId: "1",
    courseName: "Advanced React Patterns",
    employeeId: "EMP004",
    progress: 75,
    score: 88,
    startedAt: "2024-11-01",
    status: "in_progress",
    earnedPoints: 375,
    badges: ["Fast Learner", "Quiz Master"],
  },
  {
    courseId: "4",
    courseName: "Effective Communication",
    employeeId: "EMP004",
    progress: 100,
    score: 95,
    startedAt: "2024-10-15",
    completedAt: "2024-10-25",
    status: "completed",
    earnedPoints: 200,
    badges: ["Course Champion"],
  },
]

// Certificates
export const certificates: Certificate[] = [
  {
    id: "1",
    courseId: "4",
    courseName: "Effective Communication",
    employeeId: "EMP004",
    employeeName: "David Kim",
    issuedAt: "2024-10-25",
    certificateNumber: "CERT-2024-EC-00456",
    qrCode: "https://verify.acmecorp.com/CERT-2024-EC-00456",
    skills: ["Communication", "Presentation", "Writing"],
    instructor: "Emma Stone",
    verificationUrl: "https://verify.acmecorp.com/CERT-2024-EC-00456",
  },
]

// Candidates for AI Interview
export const candidates: Candidate[] = [
  {
    id: "1",
    name: "Alex Thompson",
    email: "alex.t@email.com",
    phone: "+1 555-1001",
    position: "Senior Developer",
    department: "Engineering",
    resumeUrl: "/resumes/alex.pdf",
    status: "ai_interview",
    appliedDate: "2024-11-20",
    aiScore: 82,
    interviewDate: "2024-12-03",
    notes: "Strong technical background",
  },
  {
    id: "2",
    name: "Jennifer Lee",
    email: "jennifer.l@email.com",
    phone: "+1 555-1002",
    position: "Product Manager",
    department: "Product",
    resumeUrl: "/resumes/jennifer.pdf",
    status: "screening",
    appliedDate: "2024-11-25",
    notes: "MBA from Stanford",
  },
  {
    id: "3",
    name: "Marcus Brown",
    email: "marcus.b@email.com",
    phone: "+1 555-1003",
    position: "DevOps Engineer",
    department: "Engineering",
    resumeUrl: "/resumes/marcus.pdf",
    status: "shortlisted",
    appliedDate: "2024-11-18",
    aiScore: 91,
    notes: "Excellent AI interview performance",
  },
  {
    id: "4",
    name: "Sophia Garcia",
    email: "sophia.g@email.com",
    phone: "+1 555-1004",
    position: "UX Designer",
    department: "Design",
    resumeUrl: "/resumes/sophia.pdf",
    status: "new",
    appliedDate: "2024-12-01",
    notes: "",
  },
]

// AI Interviews
export const aiInterviews: AIInterview[] = [
  {
    id: "1",
    candidateId: "1",
    candidateName: "Alex Thompson",
    position: "Senior Developer",
    scheduledAt: "2024-12-03T10:00:00",
    completedAt: "2024-12-03T10:45:00",
    status: "completed",
    duration: 45,
    overallScore: 82,
    scores: { communication: 85, technical: 88, confidence: 78, problemSolving: 82, cultureFit: 80 },
    strengths: ["Strong technical knowledge", "Clear communication", "Good problem-solving approach"],
    weaknesses: ["Could improve confidence", "Some hesitation on system design questions"],
    recommendation: "hire",
    videoUrl: "/interviews/alex-thompson.mp4",
  },
  {
    id: "2",
    candidateId: "3",
    candidateName: "Marcus Brown",
    position: "DevOps Engineer",
    scheduledAt: "2024-11-28T14:00:00",
    completedAt: "2024-11-28T14:50:00",
    status: "completed",
    duration: 50,
    overallScore: 91,
    scores: { communication: 88, technical: 95, confidence: 90, problemSolving: 92, cultureFit: 88 },
    strengths: ["Exceptional technical depth", "Confident responses", "Excellent problem-solving"],
    weaknesses: ["Minor: Could elaborate more on team collaboration examples"],
    recommendation: "strong_hire",
    videoUrl: "/interviews/marcus-brown.mp4",
  },
]

// Payroll records
export const payrollRecords: PayrollRecord[] = [
  {
    id: "1",
    employeeId: "EMP004",
    employeeName: "David Kim",
    month: "November",
    year: 2024,
    basicSalary: 55000,
    hra: 22000,
    lta: 8333,
    specialAllowance: 15000,
    incentives: 5000,
    overtime: 2500,
    grossSalary: 107833,
    pf: 6600,
    esi: 862,
    professionalTax: 200,
    incomeTax: 15000,
    otherDeductions: 0,
    totalDeductions: 22662,
    netSalary: 85171,
    status: "paid",
    paymentDate: "2024-11-30",
    payslipUrl: "/payslips/EMP004-Nov-2024.pdf",
  },
  {
    id: "2",
    employeeId: "EMP005",
    employeeName: "Priya Sharma",
    month: "November",
    year: 2024,
    basicSalary: 47500,
    hra: 19000,
    lta: 7917,
    specialAllowance: 12000,
    incentives: 3000,
    overtime: 0,
    grossSalary: 89417,
    pf: 5700,
    esi: 715,
    professionalTax: 200,
    incomeTax: 10000,
    otherDeductions: 500,
    totalDeductions: 17115,
    netSalary: 72302,
    status: "paid",
    paymentDate: "2024-11-30",
    payslipUrl: "/payslips/EMP005-Nov-2024.pdf",
  },
  {
    id: "3",
    employeeId: "EMP004",
    employeeName: "David Kim",
    month: "December",
    year: 2024,
    basicSalary: 55000,
    hra: 22000,
    lta: 8333,
    specialAllowance: 15000,
    incentives: 8000,
    overtime: 0,
    grossSalary: 108333,
    pf: 6600,
    esi: 867,
    professionalTax: 200,
    incomeTax: 15200,
    otherDeductions: 0,
    totalDeductions: 22867,
    netSalary: 85466,
    status: "pending_approval",
  },
]

// Reimbursements
export const reimbursements: Reimbursement[] = [
  {
    id: "1",
    employeeId: "EMP004",
    employeeName: "David Kim",
    type: "travel",
    amount: 450,
    description: "Client visit - Downtown",
    receiptUrl: "/receipts/1.pdf",
    submittedAt: "2024-11-28",
    status: "approved",
    approvedBy: "Emily Rodriguez",
    approvedAt: "2024-11-29",
  },
  {
    id: "2",
    employeeId: "EMP004",
    employeeName: "David Kim",
    type: "equipment",
    amount: 150,
    description: "Mechanical keyboard",
    receiptUrl: "/receipts/2.pdf",
    submittedAt: "2024-12-01",
    status: "pending",
  },
  {
    id: "3",
    employeeId: "EMP005",
    employeeName: "Priya Sharma",
    type: "medical",
    amount: 300,
    description: "Annual health checkup",
    receiptUrl: "/receipts/3.pdf",
    submittedAt: "2024-11-25",
    status: "paid",
  },
]

// Dashboard stats
export const dashboardStats = {
  totalEmployees: 156,
  activeEmployees: 148,
  onLeave: 5,
  newJoinees: 8,
  presentToday: 142,
  absentToday: 6,
  lateToday: 4,
  pendingLeaves: 12,
  openPositions: 15,
  candidatesInPipeline: 45,
  interviewsScheduled: 8,
  coursesActive: 24,
  learningHoursThisMonth: 1250,
  certificatesIssued: 89,
  payrollProcessed: 148,
  pendingReimbursements: 23,
  totalPayrollAmount: 12500000,
}

// Leaderboard for L&D
export const leaderboard = [
  {
    rank: 1,
    employeeId: "EMP012",
    name: "Jessica Wang",
    department: "Engineering",
    points: 2450,
    level: "Expert",
    badges: 12,
  },
  {
    rank: 2,
    employeeId: "EMP008",
    name: "Robert Martinez",
    department: "Engineering",
    points: 2200,
    level: "Expert",
    badges: 10,
  },
  {
    rank: 3,
    employeeId: "EMP004",
    name: "David Kim",
    department: "Engineering",
    points: 1875,
    level: "Pro",
    badges: 8,
  },
  { rank: 4, employeeId: "EMP015", name: "Amanda Foster", department: "Sales", points: 1650, level: "Pro", badges: 7 },
  {
    rank: 5,
    employeeId: "EMP005",
    name: "Priya Sharma",
    department: "Engineering",
    points: 1400,
    level: "Intermediate",
    badges: 6,
  },
]
