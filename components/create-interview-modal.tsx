"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  Code,
  Calculator,
  Palette,
  UsersRound,
  TrendingUp,
} from "lucide-react";

const departments = [
  { id: "tech", label: "Tech", icon: Code, color: "border-dept-tech bg-blue-50 text-dept-tech" },
  { id: "finance", label: "Finance", icon: Calculator, color: "border-dept-finance bg-emerald-50 text-dept-finance" },
  { id: "design", label: "Design", icon: Palette, color: "border-dept-design bg-amber-50 text-dept-design" },
  { id: "management", label: "Management", icon: UsersRound, color: "border-dept-management bg-violet-50 text-dept-management" },
  { id: "sales", label: "Sales", icon: TrendingUp, color: "border-dept-sales bg-orange-50 text-dept-sales" },
];

const durations = [
  { value: "30", label: "30 min" },
  { value: "60", label: "60 min" },
  { value: "90", label: "90 min" },
];

interface CreateInterviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateInterviewModal({
  open,
  onOpenChange,
}: CreateInterviewModalProps) {
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [selectedDuration, setSelectedDuration] = useState("60");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Interview</DialogTitle>
          <DialogDescription>
            Fill in the details to schedule a new interview
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Candidate Information */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-700">
              Candidate Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Full Name <span className="text-danger-500">*</span>
                </label>
                <Input placeholder="e.g. Sarah Chen" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Email Address <span className="text-danger-500">*</span>
                </label>
                <Input type="email" placeholder="sarah@company.com" />
              </div>
            </div>
          </div>

          {/* Department Selection */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-700">
              Select Department <span className="text-danger-500">*</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {departments.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDept(dept.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all duration-200",
                    selectedDept === dept.id
                      ? dept.color
                      : "border-slate-200 bg-white text-slate-400 hover:bg-slate-50 hover:shadow-sm"
                  )}
                >
                  <dept.icon className="w-6 h-6" />
                  <span className="text-xs font-medium">{dept.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interview Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-700">
              Interview Details
            </h4>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Job Role <span className="text-danger-500">*</span>
              </label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select a role..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="frontend">Frontend Developer</SelectItem>
                  <SelectItem value="backend">Backend Developer</SelectItem>
                  <SelectItem value="fullstack">Full Stack Developer</SelectItem>
                  <SelectItem value="devops">DevOps Engineer</SelectItem>
                  <SelectItem value="data">Data Scientist</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Interview Date <span className="text-danger-500">*</span>
                </label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Interview Time <span className="text-danger-500">*</span>
                </label>
                <Input type="time" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Duration
              </label>
              <div className="flex gap-2">
                {durations.map((d) => (
                  <button
                    key={d.value}
                    onClick={() => setSelectedDuration(d.value)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium border transition-colors",
                      selectedDuration === d.value
                        ? "bg-primary-50 border-primary-500 text-primary-700"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Additional Interviewers
              </label>
              <Input placeholder="Search team members..." />
            </div>
          </div>

          {/* Options */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                defaultChecked
                className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              Send calendar invite to candidate
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                defaultChecked
                className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              Include AI-generated questions based on role
            </label>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button>Create Interview</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
