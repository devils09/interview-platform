"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatsCard } from "@/components/stats-card";
import { CreateInterviewModal } from "@/components/create-interview-modal";
import {
  Plus,
  Calendar,
  CheckCircle,
  BarChart3,
  ArrowRight,
  Clock,
  ExternalLink,
  FileText,
} from "lucide-react";

const upcomingInterviews = [
  {
    id: "1",
    time: "10:00",
    name: "Sarah Chen",
    title: "Tech Lead",
    role: "Frontend Developer",
    status: "live" as const,
  },
  {
    id: "2",
    time: "14:30",
    name: "Mike Ross",
    title: "Analyst",
    role: "Financial Analyst",
    status: "scheduled" as const,
  },
  {
    id: "3",
    time: "09:00",
    name: "Emma Watson",
    title: "Designer",
    role: "UX Designer",
    status: "scheduled" as const,
    tomorrow: true,
  },
];

const recentInterviews = [
  {
    id: "4",
    date: "Yesterday",
    name: "Alex Kumar",
    role: "Backend Engineer",
    score: 8,
  },
  {
    id: "5",
    date: "Mar 20",
    name: "Lisa Wong",
    role: "Product Manager",
    score: 9,
  },
];

export default function DashboardPage() {
  const [createModalOpen, setCreateModalOpen] = useState(false);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Good morning, John
          </h1>
          <p className="text-slate-500 mt-1">
            Here&apos;s what&apos;s happening with your interviews today.
          </p>
        </div>
        <Button onClick={() => setCreateModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Interview
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Interviews"
          value={24}
          trend="+12%"
          trendDirection="up"
          icon={<Calendar className="w-5 h-5" />}
        />
        <StatsCard
          title="Scheduled This Month"
          value={8}
          trend="0%"
          trendDirection="neutral"
          icon={<Clock className="w-5 h-5" />}
        />
        <StatsCard
          title="Completed This Month"
          value={16}
          trend="+8%"
          trendDirection="up"
          icon={<CheckCircle className="w-5 h-5" />}
        />
        <StatsCard
          title="Avg Score /10"
          value="4.2"
          trend="+0.3"
          trendDirection="up"
          icon={<BarChart3 className="w-5 h-5" />}
        />
      </div>

      {/* Upcoming Interviews */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl">Upcoming Interviews</CardTitle>
          <Button variant="ghost" size="sm" className="text-primary-600">
            View All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-500 mb-3">Today</p>
            {upcomingInterviews
              .filter((i) => !i.tomorrow)
              .map((interview) => (
                <div
                  key={interview.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono font-medium text-slate-600 w-12">
                      {interview.time}
                    </span>
                    <Avatar className="h-8 w-8">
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
                        {interview.title}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-600 hidden md:block">
                      {interview.role}
                    </span>
                    {interview.status === "live" ? (
                      <>
                        <Badge variant="live">Live</Badge>
                        <Button size="sm">Join</Button>
                      </>
                    ) : (
                      <Badge variant="info">Scheduled</Badge>
                    )}
                  </div>
                </div>
              ))}

            <p className="text-sm font-medium text-slate-500 mt-6 mb-3">
              Tomorrow
            </p>
            {upcomingInterviews
              .filter((i) => i.tomorrow)
              .map((interview) => (
                <div
                  key={interview.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono font-medium text-slate-600 w-12">
                      {interview.time}
                    </span>
                    <Avatar className="h-8 w-8">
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
                        {interview.title}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-600 hidden md:block">
                      {interview.role}
                    </span>
                    <Badge variant="info">Scheduled</Badge>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Interviews */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl">Recent Interviews</CardTitle>
          <Button variant="ghost" size="sm" className="text-primary-600">
            View All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            {recentInterviews.map((interview) => (
              <div
                key={interview.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-sm text-slate-500 w-20">
                    {interview.date}
                  </span>
                  <Avatar className="h-8 w-8">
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
                    <p className="text-xs text-slate-500">{interview.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="success">Completed</Badge>
                  <span className="text-sm font-semibold text-slate-700">
                    {interview.score}/10
                  </span>
                  <Button variant="ghost" size="sm">
                    <FileText className="w-4 h-4 mr-1" />
                    View Report
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <CreateInterviewModal
        open={createModalOpen}
        onOpenChange={setCreateModalOpen}
      />
    </div>
  );
}
