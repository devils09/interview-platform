"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { CheckCircle } from "lucide-react";

const plans = [
  { id: "free", name: "Free", price: "0" },
  { id: "starter", name: "Starter", price: "2,999" },
  { id: "team", name: "Team", price: "7,999" },
];

export default function RegisterPage() {
  const [selectedPlan, setSelectedPlan] = useState("team");
  const [password, setPassword] = useState("");

  const getPasswordStrength = (pw: string) => {
    let score = 0;
    if (pw.length >= 8) score += 25;
    if (/[A-Z]/.test(pw)) score += 25;
    if (/[0-9]/.test(pw)) score += 25;
    if (/[^A-Za-z0-9]/.test(pw)) score += 25;
    return score;
  };

  const strength = getPasswordStrength(password);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-600 text-white font-bold">
              IP
            </div>
            <span className="font-semibold text-xl text-slate-900">
              InterviewPlatform
            </span>
          </div>

          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              Create your account
            </h1>
            <p className="text-sm text-slate-500">
              Start conducting better interviews today
            </p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-3 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-medium">
                1
              </div>
              <span className="text-sm font-medium text-slate-900">
                Account Details
              </span>
            </div>
            <div className="flex-1 h-px bg-slate-200" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-sm font-medium">
                2
              </div>
              <span className="text-sm text-slate-500">Company</span>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Full Name <span className="text-danger-500">*</span>
              </label>
              <Input placeholder="John Doe" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Work Email <span className="text-danger-500">*</span>
              </label>
              <Input type="email" placeholder="john@company.com" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Password <span className="text-danger-500">*</span>
              </label>
              <Input
                type="password"
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {password && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Strength:</span>
                    <Progress value={strength} className="flex-1 h-1.5" />
                  </div>
                  <p className="text-xs text-slate-500">
                    Must be at least 8 characters with number & symbol
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Company Name <span className="text-danger-500">*</span>
              </label>
              <Input placeholder="Acme Inc." />
            </div>

            {/* Plan Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">
                Choose your plan:
              </label>
              <div className="grid grid-cols-3 gap-3">
                {plans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id)}
                    className={cn(
                      "flex flex-col items-center p-3 rounded-xl border-2 transition-all",
                      selectedPlan === plan.id
                        ? "border-primary-500 bg-primary-50"
                        : "border-slate-200 hover:border-slate-300"
                    )}
                  >
                    <span className="text-sm font-semibold text-slate-900">
                      {plan.name}
                    </span>
                    <span className="text-xs text-slate-500">
                      &#8377;{plan.price}
                    </span>
                    {selectedPlan === plan.id && (
                      <CheckCircle className="w-4 h-4 text-primary-600 mt-1" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                className="mt-1 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              <span>
                I agree to the{" "}
                <a href="#" className="text-primary-600 hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-primary-600 hover:underline">
                  Privacy Policy
                </a>
              </span>
            </label>

            <Button className="w-full" size="lg">
              Create Account
            </Button>
          </form>

          {/* Login link */}
          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
