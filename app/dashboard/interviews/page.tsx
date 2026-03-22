"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CreateInterviewModal } from "@/components/create-interview-modal";
import {
  Plus,
  Search,
  Clock,
  ExternalLink,
  FileText,
  Trash2,
  Copy,
  Code,
  Calculator,
  Palette,
  UsersRound,
  Radio,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type Status = "live" | "scheduled" | "completed" | "cancelled" | "no-show";

const interviews = [
  { id: "1", name: "Sarah Chen", email: "sarah@email.com", role: "Frontend Developer", level: "Senior", dept: "tech" as const, deptIcon: Code, date: "Today 10:00", status: "live" as Status, score: undefined },
  { id: "2", name: "Mike Ross", email: "mike@email.com", role: "Financial Analyst", level: "Mid", dept: "finance" as const, deptIcon: Calculator, date: "Today 14:30", status: "scheduled" as Status, score: undefined },
  { id: "3", name: "Emma Watson", email: "emma@email.com", role: "UX Designer", level: "Mid", dept: "design" as const, deptIcon: Palette, date: "Mar 23", status: "scheduled" as Status, score: undefined },
  { id: "4", name: "Alex Kumar", email: "alex@email.com", role: "Backend Engineer", level: "Junior", dept: "tech" as const, deptIcon: Code, date: "Mar 21", status: "completed" as Status, score: 8 },
  { id: "5", name: "Lisa Wong", email: "lisa@email.com", role: "Product Manager", level: "Senior", dept: "management" as const, deptIcon: UsersRound, date: "Mar 20", status: "completed" as Status, score: 9 },
];

const statusConfig: Record<Status, { label: string; icon: typeof Radio; badgeVariant: "live" | "info" | "success" | "secondary" | "warning" }> = {
  live: { label: "Live", icon: Radio, badgeVariant: "live" },
  scheduled: { label: "Scheduled", icon: Clock, badgeVariant: "info" },
  completed: { label: "Completed", icon: CheckCircle, badgeVariant: "success" },
  cancelled: { label: "Cancelled", icon: XCircle, badgeVariant: "secondary" },
  "no-show": { label: "No-show", icon: AlertCircle, badgeVariant: "warning" },
};

const deptColors: Record<string, string> = {
  tech: "text-dept-tech bg-blue-50",
  finance: "text-dept-finance bg-emerald-50",
  design: "text-dept-design bg-amber-50",
  management: "text-dept-management bg-violet-50",
};

export default function InterviewsPage() {
  const [createModalOpen, setCreateModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">All Interviews</h1>
          <p className="text-slate-500 mt-1">
            Manage and track your candidate interviews
          </p>
        </div>
        <Button onClick={() => setCreateModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Interview
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            icon={<Search className="w-4 h-4" />}
            placeholder="Search candidates..."
          />
        </div>
        <Select>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="tech">Tech</SelectItem>
            <SelectItem value="finance">Finance</SelectItem>
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="management">Management</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="live">Live</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All 24</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled 8</TabsTrigger>
          <TabsTrigger value="completed">Completed 15</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled 1</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          {/* Table */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-3 bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-500 uppercase tracking-wider">
              <div className="col-span-3">Candidate</div>
              <div className="col-span-3">Role</div>
              <div className="col-span-2">Department</div>
              <div className="col-span-2">Date</div>
              <div className="col-span-2">Status</div>
            </div>

            {/* Table Rows */}
            {interviews.map((interview) => {
              const config = statusConfig[interview.status];
              return (
                <div
                  key={interview.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-4 py-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors group items-center"
                >
                  {/* Candidate */}
                  <div className="col-span-3 flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="text-xs">
                        {interview.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {interview.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {interview.email}
                      </p>
                    </div>
                  </div>

                  {/* Role */}
                  <div className="col-span-3 flex flex-col">
                    <span className="text-sm text-slate-700">
                      {interview.role}
                    </span>
                    <span className="text-xs text-slate-500">
                      {interview.level} Level
                    </span>
                  </div>

                  {/* Department */}
                  <div className="col-span-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${deptColors[interview.dept]}`}
                    >
                      <interview.deptIcon className="w-3 h-3" />
                      <span className="capitalize">{interview.dept}</span>
                    </span>
                  </div>

                  {/* Date */}
                  <div className="col-span-2 flex items-center gap-1.5 text-sm text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {interview.date}
                  </div>

                  {/* Status + Actions */}
                  <div className="col-span-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant={config.badgeVariant}>
                        {config.label}
                      </Badge>
                      {interview.score !== undefined && (
                        <span className="text-sm font-semibold text-slate-700">
                          {interview.score}/10
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-600">
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-600">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                      {interview.status === "completed" && (
                        <button className="p-1.5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-600">
                          <FileText className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button className="p-1.5 rounded hover:bg-red-100 text-slate-400 hover:text-danger-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-slate-500">
              Showing 1-5 of 24 interviews
            </p>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" className="h-8 w-8">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              {[1, 2, 3, "...", 6].map((page, i) => (
                <Button
                  key={i}
                  variant={page === 1 ? "default" : "outline"}
                  size="sm"
                  className="h-8 w-8 p-0"
                >
                  {page}
                </Button>
              ))}
              <Button variant="outline" size="icon" className="h-8 w-8">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="scheduled">
          <div className="py-12 text-center text-slate-500">
            Scheduled interviews will appear here
          </div>
        </TabsContent>
        <TabsContent value="completed">
          <div className="py-12 text-center text-slate-500">
            Completed interviews will appear here
          </div>
        </TabsContent>
        <TabsContent value="cancelled">
          <div className="py-12 text-center text-slate-500">
            Cancelled interviews will appear here
          </div>
        </TabsContent>
      </Tabs>

      <CreateInterviewModal
        open={createModalOpen}
        onOpenChange={setCreateModalOpen}
      />
    </div>
  );
}
