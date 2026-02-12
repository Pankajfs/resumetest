import { useState } from "react";
import { Search, Filter, Calendar, FileText, TrendingUp, ChevronRight } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Link } from "react-router";

export default function Sessions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const sessions = [
    {
      id: 1,
      title: "Senior Frontend Developer - React & TypeScript",
      date: "2026-02-10",
      resumes: 28,
      topMatch: 92,
      status: "completed",
      averageScore: 78,
      threshold: 75,
    },
    {
      id: 2,
      title: "Product Manager - B2B SaaS",
      date: "2026-02-09",
      resumes: 15,
      topMatch: 87,
      status: "completed",
      averageScore: 72,
      threshold: 70,
    },
    {
      id: 3,
      title: "Data Scientist - Machine Learning",
      date: "2026-02-08",
      resumes: 42,
      topMatch: 95,
      status: "completed",
      averageScore: 81,
      threshold: 80,
    },
    {
      id: 4,
      title: "UX Designer - Enterprise Applications",
      date: "2026-02-07",
      resumes: 19,
      topMatch: 78,
      status: "completed",
      averageScore: 65,
      threshold: 65,
    },
    {
      id: 5,
      title: "Backend Engineer - Node.js & AWS",
      date: "2026-02-06",
      resumes: 35,
      topMatch: 89,
      status: "completed",
      averageScore: 74,
      threshold: 75,
    },
    {
      id: 6,
      title: "DevOps Engineer - Kubernetes & CI/CD",
      date: "2026-02-05",
      resumes: 22,
      topMatch: 91,
      status: "completed",
      averageScore: 79,
      threshold: 75,
    },
  ];

  const filteredSessions = sessions.filter((session) => {
    const matchesSearch = session.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === "all" || session.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Screening Sessions</h1>
          <p className="text-slate-400">View and manage all your resume ranking sessions.</p>
        </div>
        <Link to="/upload">
          <Button className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600">
            <FileText className="mr-2 w-4 h-4" />
            New Session
          </Button>
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-1">{sessions.length}</p>
              <p className="text-sm text-slate-400">Total Sessions</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-1">
                {sessions.reduce((acc, s) => acc + s.resumes, 0)}
              </p>
              <p className="text-sm text-slate-400">Resumes Processed</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-400 mb-1">
                {Math.round(sessions.reduce((acc, s) => acc + s.averageScore, 0) / sessions.length)}%
              </p>
              <p className="text-sm text-slate-400">Avg Match Score</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-violet-400 mb-1">
                {Math.max(...sessions.map((s) => s.topMatch))}%
              </p>
              <p className="text-sm text-slate-400">Best Match Ever</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search sessions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-violet-500"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-[180px] bg-slate-800/50 border-slate-700 text-white">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sessions</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Sessions List */}
      <div className="space-y-4">
        {filteredSessions.map((session) => (
          <Link key={session.id} to={`/sessions/${session.id}`}>
            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl hover:border-violet-500/50 transition-all">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center border border-violet-500/30 flex-shrink-0">
                      <FileText className="w-6 h-6 text-violet-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-white mb-2">{session.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          {new Date(session.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <FileText className="w-4 h-4" />
                          {session.resumes} resumes
                        </div>
                        <div className="flex items-center gap-1.5">
                          <TrendingUp className="w-4 h-4" />
                          Avg: {session.averageScore}%
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-sm text-slate-400 mb-1">Top Match</p>
                      <p className="text-2xl font-bold text-emerald-400">{session.topMatch}%</p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                    >
                      {session.status}
                    </Badge>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredSessions.length === 0 && (
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
          <CardContent className="py-12 text-center">
            <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 mb-2">No sessions found</p>
            <p className="text-sm text-slate-500">Try adjusting your search or filters</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
