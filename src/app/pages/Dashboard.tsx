import { BarChart3, Users, TrendingUp, Clock, FileText, CheckCircle, AlertCircle, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { Link } from "react-router";

export default function Dashboard() {
  const chartData = [
    { month: "Jan", resumes: 45, ranked: 38 },
    { month: "Feb", resumes: 52, ranked: 48 },
    { month: "Mar", resumes: 61, ranked: 55 },
    { month: "Apr", resumes: 58, ranked: 51 },
    { month: "May", resumes: 70, ranked: 65 },
    { month: "Jun", resumes: 83, ranked: 78 },
  ];

  const pieData = [
    { name: "Excellent (90-100%)", value: 35, color: "#8b5cf6" },
    { name: "Good (75-89%)", value: 45, color: "#d946ef" },
    { name: "Fair (60-74%)", value: 15, color: "#64748b" },
    { name: "Poor (<60%)", value: 5, color: "#334155" },
  ];

  const recentSessions = [
    { id: 1, title: "Senior Frontend Developer", date: "2026-02-10", resumes: 28, status: "completed", match: 92 },
    { id: 2, title: "Product Manager", date: "2026-02-09", resumes: 15, status: "completed", match: 87 },
    { id: 3, title: "Data Scientist", date: "2026-02-08", resumes: 42, status: "completed", match: 95 },
    { id: 4, title: "UX Designer", date: "2026-02-07", resumes: 19, status: "completed", match: 78 },
  ];

  const stats = [
    {
      title: "Total Resumes",
      value: "2,847",
      change: "+12.5%",
      icon: FileText,
      trend: "up",
      color: "text-violet-400",
      bgColor: "bg-violet-500/20",
    },
    {
      title: "Sessions This Month",
      value: "24",
      change: "+8.2%",
      icon: Clock,
      trend: "up",
      color: "text-fuchsia-400",
      bgColor: "bg-fuchsia-500/20",
    },
    {
      title: "Avg Match Score",
      value: "88.4%",
      change: "+5.1%",
      icon: TrendingUp,
      trend: "up",
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/20",
    },
    {
      title: "Top Candidates",
      value: "156",
      change: "+18.7%",
      icon: Users,
      trend: "up",
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome back! Here's your recruitment overview.</p>
        </div>
        <Link to="/upload">
          <Button className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600">
            <FileText className="mr-2 w-4 h-4" />
            New Screening
          </Button>
        </Link>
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

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Resume Activity</CardTitle>
            <CardDescription>Monthly resume uploads and rankings</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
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
                <Bar dataKey="resumes" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="ranked" fill="#d946ef" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Match Quality Distribution</CardTitle>
            <CardDescription>Breakdown of candidate match scores</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-slate-300">{item.name}</span>
                  </div>
                  <span className="text-slate-400">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Sessions */}
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white">Recent Screening Sessions</CardTitle>
              <CardDescription>Your latest resume ranking activities</CardDescription>
            </div>
            <Link to="/sessions">
              <Button variant="outline" size="sm" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                View All
                <ArrowUpRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentSessions.map((session) => (
              <Link key={session.id} to={`/sessions/${session.id}`}>
                <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors border border-slate-700 hover:border-violet-500/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center border border-violet-500/30">
                      <FileText className="w-5 h-5 text-violet-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">{session.title}</p>
                      <p className="text-sm text-slate-400">{session.date} • {session.resumes} resumes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-slate-400">Best Match</p>
                      <p className="text-lg font-semibold text-emerald-400">{session.match}%</p>
                    </div>
                    <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      {session.status}
                    </Badge>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
