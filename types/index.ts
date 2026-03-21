// types/index.ts

// TypeScript interfaces for the interview platform

export interface User {
    id: string;
    username: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Interview {
    id: string;
    userId: string;
    questions: Question[];
    aiEvaluation: AIEvaluation;
    createdAt: Date;
    updatedAt: Date;
}

export interface Question {
    id: string;
    questionText: string;
    questionType: string; // e.g., "technical", "behavioral"
}

export interface AIEvaluation {
    interviewId: string;
    score: number; // e.g., from 0 to 100
    feedback: string;
}

export interface RoomState {
    id: string;
    participants: User[];
    isActive: boolean;
}

export interface ChatMessage {
    userId: string;
    roomId: string;
    messageText: string;
    timestamp: Date;
}

// API Request/Response Types

export interface CreateInterviewRequest {
    userId: string;
    questions: Question[];
}

export interface CreateInterviewResponse {
    interviewId: string;
    success: boolean;
}

export interface GetInterviewResponse {
    interview: Interview;
}
