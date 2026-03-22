import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Clock,
  ExternalLink,
  FileText,
  Code,
  Calculator,
  Palette,
  UsersRound,
  TrendingUp,
} from "lucide-react";

type InterviewStatus = "live" | "scheduled" | "completed" | "cancelled" | "no-show";
type Department = "tech" | "finance" | "design" | "management" | "sales";

interface InterviewCardProps {
  candidateName: string;
  candidateEmail: string;
  role: string;
  department: Department;
  date: string;
  time?: string;
  status: InterviewStatus;
  score?: number;
}

const departmentIcons: Record<Department, React.ReactNode> = {
  tech: <Code className="w-3.5 h-3.5" />,
  finance: <Calculator className="w-3.5 h-3.5" />,
  design: <Palette className="w-3.5 h-3.5" />,
  management: <UsersRound className="w-3.5 h-3.5" />,
  sales: <TrendingUp className="w-3.5 h-3.5" />,
};

const statusConfig: Record<
  InterviewStatus,
  { label: string; variant: "live" | "info" | "success" | "secondary" | "warning" }
> = {
  live: { label: "Live", variant: "live" },
  scheduled: { label: "Scheduled", variant: "info" },
  completed: { label: "Completed", variant: "success" },
  cancelled: { label: "Cancelled", variant: "secondary" },
  "no-show": { label: "No-show", variant: "warning" },
};

export function InterviewCard({
  candidateName,
  candidateEmail,
  role,
  department,
  date,
  time,
  status,
  score,
}: InterviewCardProps) {
  const initials = candidateName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const statusInfo = statusConfig[status];

  return (
    <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 bg-white hover:shadow-sm transition-all group">
      <div className="flex items-center gap-4">
        <Avatar className="h-10 w-10">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium text-slate-900">{candidateName}</p>
          <p className="text-xs text-slate-500">{candidateEmail}</p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-2">
        <span className="text-sm text-slate-600">{role}</span>
      </div>

      <div className="hidden md:flex items-center gap-1.5">
        <Badge variant={department as "tech" | "finance" | "design" | "management" | "sales"}>
          {departmentIcons[department]}
          <span className="ml-1 capitalize">{department}</span>
        </Badge>
      </div>

      <div className="hidden lg:flex items-center gap-1.5 text-sm text-slate-600">
        <Clock className="w-3.5 h-3.5 text-slate-400" />
        <span>{date}</span>
        {time && <span className="text-slate-400">at {time}</span>}
      </div>

      <div className="flex items-center gap-3">
        <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
        {score !== undefined && (
          <span className="text-sm font-semibold text-slate-700">
            {score}/10
          </span>
        )}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {status === "live" || status === "scheduled" ? (
            <Button size="sm" variant="default">
              Join
            </Button>
          ) : status === "completed" ? (
            <Button size="sm" variant="ghost">
              <FileText className="w-4 h-4" />
            </Button>
          ) : null}
          <Button size="icon" variant="ghost" className="h-8 w-8">
            <ExternalLink className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
