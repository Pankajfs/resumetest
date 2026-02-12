import { Users, FileText, TrendingUp, DollarSign, Activity, AlertTriangle, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Users",
      value: "1,284",
      change: "+12.5%",
      icon: Users,
      color: "text-violet-400",
      bgColor: "bg-violet-500/20",
    },
    {
      title: "Active Subscriptions",
      value: "892",
      change: "+8.2%",
      icon: TrendingUp,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/20",
    },
    {
      title: "Total Revenue",
      value: "$127,540",
      change: "+15.3%",
      icon: DollarSign,
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
    },
    {
      title: "Resumes Processed",
      value: "45,289",
      change: "+23.1%",
      icon: FileText,
      color: "text-fuchsia-400",
      bgColor: "bg-fuchsia-500/20",
    },
  ];

  const revenueData = [
    { month: "Jan", revenue: 95000 },
    { month: "Feb", revenue: 127540 },
    { month: "Mar", revenue: 0 },
  ];

  const usageData = [
    { month: "Sep", resumes: 12500 },
    { month: "Oct", resumes: 18200 },
    { month: "Nov", resumes: 22100 },
    { month: "Dec", resumes: 28400 },
    { month: "Jan", resumes: 35600 },
    { month: "Feb", resumes: 45289 },
  ];

  const recentUsers = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice@techcorp.com",
      company: "TechCorp",
      plan: "Professional",
      status: "active",
      joined: "2026-02-10",
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob@startup.io",
      company: "Startup Inc",
      plan: "Starter",
      status: "active",
      joined: "2026-02-09",
    },
    {
      id: 3,
      name: "Carol White",
      email: "carol@enterprise.com",
      company: "Enterprise Co",
      plan: "Enterprise",
      status: "active",
      joined: "2026-02-08",
    },
    {
      id: 4,
      name: "David Brown",
      email: "david@company.com",
      company: "Company LLC",
      plan: "Professional",
      status: "trial",
      joined: "2026-02-07",
    },
  ];

  const systemAlerts = [
    {
      id: 1,
      type: "warning",
      message: "High API usage detected - 85% of daily limit",
      time: "10 minutes ago",
    },
    {
      id: 2,
      type: "info",
      message: "Database backup completed successfully",
      time: "2 hours ago",
    },
    {
      id: 3,
      type: "success",
      message: "System update deployed to production",
      time: "5 hours ago",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center border border-amber-500/30">
          <Shield className="w-6 h-6 text-amber-400" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Admin Dashboard</h1>
          <p className="text-slate-400">System overview and management</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center border border-${stat.color.split('-')[1]}-500/30`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                    {stat.change}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* System Alerts */}
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white">System Alerts</CardTitle>
              <CardDescription>Recent system notifications</CardDescription>
            </div>
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-300 border-amber-500/30">
              {systemAlerts.length} Active
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {systemAlerts.map((alert) => (
            <div
              key={alert.id}
              className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                alert.type === "warning"
                  ? "bg-amber-500/20 border border-amber-500/30"
                  : alert.type === "success"
                  ? "bg-emerald-500/20 border border-emerald-500/30"
                  : "bg-blue-500/20 border border-blue-500/30"
              }`}>
                <AlertTriangle className={`w-5 h-5 ${
                  alert.type === "warning"
                    ? "text-amber-400"
                    : alert.type === "success"
                    ? "text-emerald-400"
                    : "text-blue-400"
                }`} />
              </div>
              <div className="flex-1">
                <p className="text-white font-medium mb-1">{alert.message}</p>
                <p className="text-sm text-slate-400">{alert.time}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Monthly Revenue</CardTitle>
            <CardDescription>Revenue trends over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value) => `$${value.toLocaleString()}`}
                />
                <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Usage Chart */}
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Resume Processing</CardTitle>
            <CardDescription>Monthly resume volume</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="resumes" fill="#d946ef" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Users */}
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Recent User Registrations</CardTitle>
          <CardDescription>Latest users who joined the platform</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-slate-800/50">
                <TableHead className="text-slate-400">User</TableHead>
                <TableHead className="text-slate-400">Company</TableHead>
                <TableHead className="text-slate-400">Plan</TableHead>
                <TableHead className="text-slate-400">Status</TableHead>
                <TableHead className="text-slate-400">Joined</TableHead>
                <TableHead className="text-slate-400"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentUsers.map((user) => (
                <TableRow key={user.id} className="border-slate-800 hover:bg-slate-800/50">
                  <TableCell>
                    <div>
                      <p className="font-medium text-white">{user.name}</p>
                      <p className="text-sm text-slate-400">{user.email}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-300">{user.company}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-violet-500/20 text-violet-300 border-violet-500/30">
                      {user.plan}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={
                        user.status === "active"
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-300 border-amber-500/30"
                      }
                    >
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-300">
                    {new Date(user.joined).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="text-violet-400 hover:text-violet-300 hover:bg-violet-500/10">
                      View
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
