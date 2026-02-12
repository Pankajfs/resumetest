import { useParams, Link } from "react-router";
import { ArrowLeft, Download, Mail, Phone, MapPin, Briefcase, GraduationCap, Award, Star, ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export default function SessionDetail() {
  const { sessionId } = useParams();

  const session = {
    id: sessionId,
    title: "Senior Frontend Developer - React & TypeScript",
    date: "2026-02-10",
    jobDescription: "We are looking for an experienced Senior Frontend Developer with strong React and TypeScript skills. The ideal candidate should have 5+ years of experience building scalable web applications, expertise in modern frontend frameworks, and a passion for creating exceptional user experiences.",
    threshold: 75,
  };

  const candidates = [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      score: 92,
      status: "shortlisted",
      experience: "8 years",
      education: "B.S. Computer Science, Stanford",
      skills: ["React", "TypeScript", "Node.js", "AWS", "GraphQL", "Testing"],
      summary: "Experienced frontend developer with a strong track record of building scalable web applications. Led multiple teams and contributed to open-source projects.",
      highlights: [
        "8+ years of React experience",
        "Led team of 5 developers",
        "Contributed to React core library",
        "AWS certified",
      ],
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "m.chen@email.com",
      phone: "+1 (555) 234-5678",
      location: "New York, NY",
      score: 87,
      status: "shortlisted",
      experience: "6 years",
      education: "M.S. Software Engineering, MIT",
      skills: ["React", "TypeScript", "Vue.js", "Docker", "CI/CD"],
      summary: "Full-stack developer with frontend specialization. Strong problem-solving skills and experience with modern development workflows.",
      highlights: [
        "6 years in frontend development",
        "Published NPM packages",
        "Conference speaker",
        "Agile certified",
      ],
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      email: "emily.r@email.com",
      phone: "+1 (555) 345-6789",
      location: "Austin, TX",
      score: 84,
      status: "under review",
      experience: "5 years",
      education: "B.S. Computer Science, UT Austin",
      skills: ["React", "JavaScript", "CSS", "Figma", "Jest"],
      summary: "Creative frontend developer with strong design sensibility. Experience building beautiful and performant user interfaces.",
      highlights: [
        "5 years React experience",
        "Strong UI/UX focus",
        "Open source contributor",
        "Design background",
      ],
    },
    {
      id: 4,
      name: "David Kim",
      email: "david.kim@email.com",
      phone: "+1 (555) 456-7890",
      location: "Seattle, WA",
      score: 78,
      status: "under review",
      experience: "7 years",
      education: "B.S. Information Systems, UW",
      skills: ["React", "Angular", "TypeScript", "Redux", "Webpack"],
      summary: "Versatile frontend engineer with experience across multiple frameworks. Strong technical leadership and mentoring skills.",
      highlights: [
        "7 years in web development",
        "Framework agnostic",
        "Team lead experience",
        "Performance optimization expert",
      ],
    },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-400";
    if (score >= 80) return "text-blue-400";
    if (score >= 70) return "text-violet-400";
    return "text-slate-400";
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return "bg-emerald-500/20 border-emerald-500/30";
    if (score >= 80) return "bg-blue-500/20 border-blue-500/30";
    if (score >= 70) return "bg-violet-500/20 border-violet-500/30";
    return "bg-slate-500/20 border-slate-500/30";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <Link to="/sessions">
            <Button variant="outline" size="icon" className="border-slate-700 text-slate-300 hover:bg-slate-800">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{session.title}</h1>
            <p className="text-slate-400">
              {new Date(session.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })} • {candidates.length} candidates
            </p>
          </div>
        </div>
        <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
          <Download className="mr-2 w-4 h-4" />
          Export Results
        </Button>
      </div>

      {/* Job Description */}
      <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Job Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-slate-300 leading-relaxed">{session.jobDescription}</p>
          <div className="mt-4">
            <Badge variant="secondary" className="bg-violet-500/20 text-violet-300 border-violet-500/30">
              Fit Threshold: {session.threshold}%
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Candidates */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Ranked Candidates</h2>
          <p className="text-sm text-slate-400">
            {candidates.filter((c) => c.score >= session.threshold).length} above threshold
          </p>
        </div>

        {candidates.map((candidate, index) => (
          <Card key={candidate.id} className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
            <CardContent className="pt-6">
              <Tabs defaultValue="overview" className="w-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-lg">
                      #{index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-white">{candidate.name}</h3>
                        <Badge
                          variant="secondary"
                          className={getScoreBgColor(candidate.score)}
                        >
                          {candidate.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-4 h-4" />
                          {candidate.email}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-4 h-4" />
                          {candidate.phone}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4" />
                          {candidate.location}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-400 mb-1">Match Score</p>
                    <p className={`text-3xl font-bold ${getScoreColor(candidate.score)}`}>
                      {candidate.score}%
                    </p>
                  </div>
                </div>

                <Progress value={candidate.score} className="h-2 mb-4" />

                <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="highlights">Highlights</TabsTrigger>
                  <TabsTrigger value="skills">Skills</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 mt-4">
                  <p className="text-slate-300">{candidate.summary}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <Briefcase className="w-5 h-5 text-violet-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-slate-400">Experience</p>
                        <p className="text-white font-medium">{candidate.experience}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-5 h-5 text-violet-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-slate-400">Education</p>
                        <p className="text-white font-medium">{candidate.education}</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="highlights" className="mt-4">
                  <div className="space-y-3">
                    {candidate.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Star className="w-5 h-5 text-violet-400 mt-0.5 flex-shrink-0" />
                        <p className="text-slate-300">{highlight}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="skills" className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-violet-500/20 text-violet-300 border-violet-500/30"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </TabsContent>

                <Separator className="my-4 bg-slate-800" />

                <div className="flex items-center justify-end gap-3">
                  <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                    <Download className="mr-2 w-4 h-4" />
                    Download Resume
                  </Button>
                  <Button className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600">
                    <Mail className="mr-2 w-4 h-4" />
                    Contact Candidate
                  </Button>
                </div>
              </Tabs>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
