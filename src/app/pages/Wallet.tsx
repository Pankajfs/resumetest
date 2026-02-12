import { Wallet as WalletIcon, Plus, TrendingDown, TrendingUp, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Wallet() {
  const balance = {
    total: 150,
    used: 45,
    remaining: 105,
  };

  const usageData = [
    { date: "Feb 1", credits: 150 },
    { date: "Feb 3", credits: 142 },
    { date: "Feb 5", credits: 135 },
    { date: "Feb 7", credits: 128 },
    { date: "Feb 9", credits: 118 },
    { date: "Feb 11", credits: 105 },
  ];

  const transactions = [
    {
      id: 1,
      type: "purchase",
      description: "Credit Package - 100 credits",
      amount: 100,
      date: "2026-02-01",
      cost: "$50.00",
    },
    {
      id: 2,
      type: "usage",
      description: "Resume screening session",
      amount: -8,
      date: "2026-02-10",
      session: "Senior Frontend Developer",
    },
    {
      id: 3,
      type: "usage",
      description: "Resume screening session",
      amount: -6,
      date: "2026-02-09",
      session: "Product Manager",
    },
    {
      id: 4,
      type: "usage",
      description: "Resume screening session",
      amount: -12,
      date: "2026-02-08",
      session: "Data Scientist",
    },
    {
      id: 5,
      type: "usage",
      description: "Resume screening session",
      amount: -10,
      date: "2026-02-07",
      session: "UX Designer",
    },
    {
      id: 6,
      type: "purchase",
      description: "Monthly plan credits",
      amount: 50,
      date: "2026-02-01",
      cost: "$0.00",
    },
  ];

  const usagePercentage = (balance.used / balance.total) * 100;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Credit Wallet</h1>
          <p className="text-slate-400">Manage your screening credits and usage history.</p>
        </div>
        <Button className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600">
          <Plus className="mr-2 w-4 h-4" />
          Buy Credits
        </Button>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center border border-violet-500/30">
                <WalletIcon className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Total Credits</p>
                <p className="text-3xl font-bold text-white">{balance.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center border border-red-500/30">
                <TrendingDown className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Used This Month</p>
                <p className="text-3xl font-bold text-white">{balance.used}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500/20 to-green-500/20 flex items-center justify-center border border-emerald-500/30">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Remaining</p>
                <p className="text-3xl font-bold text-white">{balance.remaining}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usage Overview */}
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Credit Usage</CardTitle>
          <CardDescription>Your credit consumption over time</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Usage this month</span>
              <span className="text-white font-semibold">
                {balance.used} / {balance.total} credits ({usagePercentage.toFixed(0)}%)
              </span>
            </div>
            <Progress value={usagePercentage} className="h-2" />
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Line type="monotone" dataKey="credits" stroke="#8b5cf6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Transaction History</CardTitle>
          <CardDescription>All credit purchases and usage</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-slate-800/50">
                <TableHead className="text-slate-400">Date</TableHead>
                <TableHead className="text-slate-400">Description</TableHead>
                <TableHead className="text-slate-400">Type</TableHead>
                <TableHead className="text-slate-400 text-right">Credits</TableHead>
                <TableHead className="text-slate-400 text-right">Cost</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id} className="border-slate-800 hover:bg-slate-800/50">
                  <TableCell className="text-slate-300">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {new Date(transaction.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                  </TableCell>
                  <TableCell className="text-white">
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      {transaction.session && (
                        <p className="text-sm text-slate-400">{transaction.session}</p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={
                        transaction.type === "purchase"
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                          : "bg-slate-500/20 text-slate-300 border-slate-500/30"
                      }
                    >
                      {transaction.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <span
                      className={`font-semibold ${
                        transaction.amount > 0 ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {transaction.amount > 0 ? "+" : ""}
                      {transaction.amount}
                    </span>
                  </TableCell>
                  <TableCell className="text-right text-slate-300">
                    {transaction.cost || "-"}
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
