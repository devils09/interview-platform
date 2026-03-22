import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Code,
  Calculator,
  Palette,
  UsersRound,
  Sparkles,
  ArrowRight,
  Star,
  CheckCircle,
  Play,
} from "lucide-react";

const features = [
  {
    icon: Code,
    title: "Tech",
    description: "Live code execution with 60+ languages, real-time collaboration",
    color: "text-dept-tech bg-blue-50",
  },
  {
    icon: Calculator,
    title: "Finance",
    description: "Excel-like spreadsheet grids for financial modeling tasks",
    color: "text-dept-finance bg-emerald-50",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Collaborative whiteboard for design thinking exercises",
    color: "text-dept-design bg-amber-50",
  },
  {
    icon: UsersRound,
    title: "Management",
    description: "Document templates for case studies and leadership scenarios",
    color: "text-dept-management bg-violet-50",
  },
];

const steps = [
  {
    number: "01",
    title: "Create Room",
    description: "Select role & questions for the interview",
  },
  {
    number: "02",
    title: "Invite Candidate",
    description: "Email sent automatically with the interview link",
  },
  {
    number: "03",
    title: "Conduct Interview",
    description: "Video + collaborative workspace with AI assistance",
  },
];

const plans = [
  {
    name: "Free",
    price: "0",
    period: "/month",
    features: ["3 interviews", "1 user", "Basic AI"],
    cta: "Sign Up",
    popular: false,
  },
  {
    name: "Starter",
    price: "2,999",
    period: "/month",
    features: ["30 interviews", "3 users", "Full AI", "Email support"],
    cta: "Start Trial",
    popular: false,
  },
  {
    name: "Team",
    price: "7,999",
    period: "/month",
    features: ["Unlimited interviews", "10 users", "Full AI", "Priority support"],
    cta: "Start Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: [
      "Unlimited interviews",
      "Unlimited users",
      "Custom AI",
      "SLA & dedicated manager",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-600 text-white font-bold text-sm">
                IP
              </div>
              <span className="font-semibold text-slate-900">
                InterviewPlatform
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                Pricing
              </a>
              <a href="#how-it-works" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                How It Works
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-blue-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Now with AI-powered evaluation
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Conduct interviews that{" "}
              <span className="text-primary-600">get results</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Multi-role workspace for Tech, Finance, Design, and Management
              interviews. With AI assistance to evaluate and score candidates.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Link href="/register">
                <Button size="lg" className="text-base px-8">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-base px-8">
                <Play className="mr-2 w-4 h-4" />
                Watch Demo
              </Button>
            </div>
            <div className="flex items-center justify-center gap-1 text-sm text-slate-500">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-warning-400 text-warning-400"
                />
              ))}
              <span className="ml-2">
                &quot;Reduced our hiring time by 60%&quot; - CTO, TechCorp
              </span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-16 relative">
            <div className="bg-slate-900 rounded-2xl shadow-2xl p-4 md:p-6 mx-auto max-w-5xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  {["24 Interviews", "8 Scheduled", "16 Completed", "4.2 Avg"].map(
                    (stat) => (
                      <div
                        key={stat}
                        className="bg-white rounded-lg p-4 border border-slate-200"
                      >
                        <div className="text-2xl font-bold text-slate-900">
                          {stat.split(" ")[0]}
                        </div>
                        <div className="text-xs text-slate-500">
                          {stat.split(" ").slice(1).join(" ")}
                        </div>
                      </div>
                    )
                  )}
                </div>
                <div className="h-32 bg-white rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 text-sm">
                  Interview Timeline Preview
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              One platform. Every interview type.
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Purpose-built workspaces for every department, with AI-powered
              question generation and evaluation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group hover:-translate-y-1 transition-all duration-200"
              >
                <CardContent className="p-6">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.color} mb-4`}
                  >
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AI Features Banner */}
          <Card className="bg-gradient-to-r from-primary-600 to-blue-700 border-0 text-white">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Sparkles className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">
                    AI-Powered Features
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      "Generate questions by topic & difficulty",
                      "Real-time code review & suggestions",
                      "Automated scoring & evaluation reports",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 mt-0.5 shrink-0 text-green-300" />
                        <span className="text-sm text-white/90">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Simple as 1-2-3
            </h2>
            <p className="text-lg text-slate-600">
              Get started in minutes, not days.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-slate-200" />
                )}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 text-2xl font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Simple, transparent pricing
            </h2>
            <div className="inline-flex items-center rounded-full bg-slate-200 p-1">
              <button className="px-4 py-1.5 rounded-full bg-white text-sm font-medium text-slate-900 shadow-sm">
                Monthly
              </button>
              <button className="px-4 py-1.5 rounded-full text-sm font-medium text-slate-600">
                Yearly - Save 20%
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={
                  plan.popular
                    ? "border-primary-500 border-2 relative shadow-lg"
                    : ""
                }
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-500 text-white text-xs font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-6">
                    {plan.price !== "Custom" ? (
                      <>
                        <span className="text-3xl font-bold text-slate-900">
                          &#8377;{plan.price}
                        </span>
                        <span className="text-sm text-slate-500">
                          {plan.period}
                        </span>
                      </>
                    ) : (
                      <span className="text-3xl font-bold text-slate-900">
                        Custom
                      </span>
                    )}
                  </div>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle className="w-4 h-4 text-success-500 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.popular ? "default" : "outline"}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-600 text-white font-bold text-sm">
                IP
              </div>
              <span className="font-semibold text-white">
                InterviewPlatform
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Support
              </a>
            </div>
            <p className="text-sm">
              &copy; 2024 InterviewPlatform. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
