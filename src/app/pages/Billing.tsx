import { CreditCard, Download, Calendar, CheckCircle, FileText } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

export default function Billing() {
  const subscription = {
    plan: "Professional",
    status: "active",
    nextBilling: "2026-03-12",
    amount: "$149.00",
  };

  const invoices = [
    {
      id: "INV-2026-002",
      date: "2026-02-12",
      amount: "$149.00",
      status: "paid",
      description: "Professional Plan - Monthly",
    },
    {
      id: "INV-2026-001",
      date: "2026-01-12",
      amount: "$149.00",
      status: "paid",
      description: "Professional Plan - Monthly",
    },
    {
      id: "INV-2025-012",
      date: "2025-12-12",
      amount: "$149.00",
      status: "paid",
      description: "Professional Plan - Monthly",
    },
    {
      id: "INV-2025-011",
      date: "2025-11-12",
      amount: "$149.00",
      status: "paid",
      description: "Professional Plan - Monthly",
    },
  ];

  const paymentMethod = {
    type: "Visa",
    last4: "4242",
    expiry: "12/2027",
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Billing & Invoices</h1>
        <p className="text-slate-400">Manage your subscription and payment history.</p>
      </div>

      {/* Current Subscription */}
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white">Current Subscription</CardTitle>
              <CardDescription>Your active plan and billing details</CardDescription>
            </div>
            <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
              <CheckCircle className="w-3 h-3 mr-1" />
              {subscription.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
              <p className="text-sm text-slate-400 mb-1">Current Plan</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                {subscription.plan}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
              <p className="text-sm text-slate-400 mb-1">Next Billing Date</p>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-violet-400" />
                <p className="text-lg font-semibold text-white">
                  {new Date(subscription.nextBilling).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
              <p className="text-sm text-slate-400 mb-1">Amount</p>
              <p className="text-2xl font-bold text-white">{subscription.amount}</p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
              Change Plan
            </Button>
            <Button variant="outline" className="border-red-700 text-red-400 hover:bg-red-500/10">
              Cancel Subscription
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Payment Method</CardTitle>
          <CardDescription>Your default payment method</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-slate-700">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center border border-blue-500/30">
                <CreditCard className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-white">
                  {paymentMethod.type} •••• {paymentMethod.last4}
                </p>
                <p className="text-sm text-slate-400">Expires {paymentMethod.expiry}</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="border-slate-700 text-slate-300 hover:bg-slate-800">
              Update
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoice History */}
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Invoice History</CardTitle>
          <CardDescription>Download your past invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-slate-800/50">
                <TableHead className="text-slate-400">Invoice</TableHead>
                <TableHead className="text-slate-400">Date</TableHead>
                <TableHead className="text-slate-400">Description</TableHead>
                <TableHead className="text-slate-400">Amount</TableHead>
                <TableHead className="text-slate-400">Status</TableHead>
                <TableHead className="text-slate-400"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id} className="border-slate-800 hover:bg-slate-800/50">
                  <TableCell className="font-medium text-white">{invoice.id}</TableCell>
                  <TableCell className="text-slate-300">
                    {new Date(invoice.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell className="text-slate-300">{invoice.description}</TableCell>
                  <TableCell className="text-slate-300">{invoice.amount}</TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                    >
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="text-violet-400 hover:text-violet-300 hover:bg-violet-500/10">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
