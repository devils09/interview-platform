export interface User {
  id: string
  email: string
  username: string
  role: 'interviewer' | 'candidate' | 'admin'
  department?: Department
  avatarUrl?: string
  createdAt: Date
}

export type Department = 'tech' | 'finance' | 'design' | 'management' | 'sales'

export interface Interview {
  id: string
  title: string
  description?: string
  department: Department
  role: string
  experienceLevel: 'junior' | 'mid' | 'senior' | 'lead'
  status: 'draft' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
  interviewerId: string
  candidateId?: string
  scheduledAt?: Date
  duration: number // in minutes
  questions: Question[]
  evaluations?: Evaluation[]
  roomId?: string
  createdAt: Date
  updatedAt: Date
}

export interface Question {
  id: string
  text: string
  type: 'technical' | 'behavioral' | 'situational' | 'coding' | 'case_study'
  difficulty: 'easy' | 'medium' | 'hard'
  department: Department
  expectedAnswer?: string
  points?: number
  order: number
}

export interface Evaluation {
  id: string
  interviewId: string
  questionId: string
  evaluatorId: string
  score: number // 0-100
  feedback: string
  strengths: string[]
  improvements: string[]
  aiGenerated: boolean
  createdAt: Date
}

export interface Room {
  id: string
  interviewId: string
  status: 'waiting' | 'active' | 'ended'
  participants: RoomParticipant[]
  chatMessages: ChatMessage[]
  sharedCode?: SharedCode
  whiteboardData?: any
  timer?: Timer
  createdAt: Date
}

export interface RoomParticipant {
  userId: string
  role: 'interviewer' | 'candidate' | 'observer'
  joinedAt: Date
  videoEnabled: boolean
  audioEnabled: boolean
  screenSharing: boolean
}

export interface ChatMessage {
  id: string
  roomId: string
  userId: string
  content: string
  timestamp: Date
  isSystem?: boolean
}

export interface SharedCode {
  language: string
  content: string
  lastUpdatedBy: string
  lastUpdatedAt: Date
}

export interface Timer {
  duration: number // in seconds
  remaining: number
  isRunning: boolean
  startedAt?: Date
}

export interface Template {
  id: string
  name: string
  description?: string
  department: Department
  role: string
  questions: Question[]
  isPublic: boolean
  createdBy: string
  usageCount: number
  createdAt: Date
}

export interface TeamMember {
  id: string
  email: string
  role: 'owner' | 'admin' | 'member' | 'viewer'
  invitedAt: Date
  joinedAt?: Date
  status: 'pending' | 'active' | 'inactive'
}

export interface Subscription {
  id: string
  userId: string
  plan: 'free' | 'pro' | 'team' | 'enterprise'
  status: 'active' | 'cancelled' | 'past_due'
  stripeCustomerId?: string
  stripeSubscriptionId?: string
  currentPeriodEnd?: Date
  features: string[]
}
