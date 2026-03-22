import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Download, CreditCard } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "0",
    interviews: "3 interviews",
    users: "1 user",
    ai: "Basic AI",
    current: false,
  },
  {
    name: "Starter",
    price: "2,999",
    interviews: "30 interviews",
    users: "3 users",
    ai: "Full AI",
    current: false,
  },
  {
    name: "Team",
    price: "7,999",
    interviews: "Unlimited",
    users: "10 users",
    ai: "Full AI + Priority support",
    current: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    interviews: "Unlimited",
    users: "Unlimited users",
    ai: "Custom AI + SLA + Dedicated manager",
    current: false,
  },
];

const invoices = [
  { date: "Mar 22, 2024", description: "Team Plan - Monthly", amount: "7,999", status: "Paid" },
  { date: "Feb 22, 2024", description: "Team Plan - Monthly", amount: "7,999", status: "Paid" },
  { date: "Jan 22, 2024", description: "Starter Plan - Monthly", amount: "2,999", status: "Paid" },
];

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Billing & Subscription
        </h1>
        <p className="text-slate-500 mt-1">
          Manage your subscription plan and payment methods
        </p>
      </div>

      {/* Current Plan */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-semibold text-slate-900">
                  Current Plan: Team
                </h2>
                <Badge variant="success">Active</Badge>
              </div>
              <p className="text-3xl font-bold text-slate-900">
                &#8377;7,999
                <span className="text-sm font-normal text-slate-500">
                  {" "}
                  / month
                </span>
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Next billing date: April 22, 2024
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">Manage Subscription</Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download Invoices
              </Button>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-600">Interviews: 12 / Unlimited</span>
              </div>
              <Progress value={30} />
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-600">Team members: 5 / 10</span>
                <span className="text-slate-500">50%</span>
              </div>
              <Progress value={50} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Available Plans */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">
          Available Plans
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={
                plan.current
                  ? "border-primary-500 border-2 relative"
                  : ""
              }
            >
              {plan.current && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-500 text-white text-xs font-medium rounded-full">
                  Current
                </div>
              )}
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">
                  {plan.name}
                </h3>
                <p className="text-2xl font-bold text-slate-900 mt-2">
                  {plan.price !== "Custom" ? (
                    <>&#8377;{plan.price}<span className="text-sm font-normal text-slate-500">/mo</span></>
                  ) : (
                    "Custom"
                  )}
                </p>
                <ul className="mt-4 space-y-2">
                  {[plan.interviews, plan.users, plan.ai].map((feature) => (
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
                  variant={plan.current ? "secondary" : "outline"}
                  className="w-full mt-4"
                  disabled={plan.current}
                >
                  {plan.current
                    ? "Current"
                    : plan.price === "Custom"
                      ? "Contact Sales"
                      : "Switch Plan"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg">
                <CreditCard className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Visa ending in 4242
                </p>
                <p className="text-xs text-slate-500">Exp: 12/25</p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Update Payment Method
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Billing History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Billing History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-2">
                    Date
                  </th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-2">
                    Description
                  </th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-2">
                    Amount
                  </th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-2">
                    Status
                  </th>
                  <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-2">
                    PDF
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice, i) => (
                  <tr
                    key={i}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="py-3 px-2 text-sm text-slate-600">
                      {invoice.date}
                    </td>
                    <td className="py-3 px-2 text-sm text-slate-900">
                      {invoice.description}
                    </td>
                    <td className="py-3 px-2 text-sm font-medium text-slate-900">
                      &#8377;{invoice.amount}
                    </td>
                    <td className="py-3 px-2">
                      <Badge variant="success">{invoice.status}</Badge>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Download className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
