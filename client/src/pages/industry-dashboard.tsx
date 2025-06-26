import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import TalentPool from "./talent-pool";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Building2, 
  Users, 
  BookOpen, 
  Calendar,
  TrendingUp,
  Award,
  FileText,
  Video,
  UserPlus,
  Target,
  BarChart3,
  Briefcase
} from "lucide-react";

interface IndustryDashboardData {
  company: {
    id: number;
    name: string;
    manager: string;
    sector: string;
    partnershipStatus: string;
    profileImage?: string;
  };
  engagement: {
    studentsReached: number;
    contentViews: number;
    workshopsHosted: number;
    internsRecruited: number;
  };
  currentPrograms: {
    id: number;
    title: string;
    type: 'workshop' | 'internship' | 'content';
    participants: number;
    status: string;
  }[];
  talentPipeline: {
    applicants: number;
    shortlisted: number;
    hired: number;
  };
  csrImpact: {
    totalInvestment: number;
    studentsImpacted: number;
    skillsDelivered: number;
  };
}

export default function IndustryDashboard() {
  const [activeSection, setActiveSection] = useState<'dashboard' | 'content' | 'workshops' | 'talent' | 'analytics'>('dashboard');

  // Mock data for demo - in real app this would come from API
  const dashboardData: IndustryDashboardData = {
    company: {
      id: 1,
      name: "GreenFuture Innovations",
      manager: "Arjun Sharma",
      sector: "Solar & Green Hydrogen",
      partnershipStatus: "Gold Partner"
    },
    engagement: {
      studentsReached: 512,
      contentViews: 2840,
      workshopsHosted: 4,
      internsRecruited: 12
    },
    currentPrograms: [
      {
        id: 1,
        title: "PEM Electrolyzer Masterclass",
        type: 'workshop',
        participants: 45,
        status: 'Active'
      },
      {
        id: 2,
        title: "Summer Internship Program",
        type: 'internship',
        participants: 8,
        status: 'Ongoing'
      },
      {
        id: 3,
        title: "Cost-Effective PEM Systems",
        type: 'content',
        participants: 156,
        status: 'Published'
      }
    ],
    talentPipeline: {
      applicants: 112,
      shortlisted: 23,
      hired: 3
    },
    csrImpact: {
      totalInvestment: 850000,
      studentsImpacted: 512,
      skillsDelivered: 1240
    }
  };

  const handleLogout = () => {
    window.location.href = '/';
  };

  if (activeSection === 'dashboard') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Building2 className="h-8 w-8 text-blue-600" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Industry Portal</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{dashboardData.company.name}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  {dashboardData.company.partnershipStatus}
                </Badge>
                <Button variant="outline" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="container mx-auto px-4">
            <div className="flex space-x-8">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'content', label: 'Content Hub', icon: BookOpen },
                { id: 'workshops', label: 'Workshops', icon: Video },
                { id: 'talent', label: 'Talent Pool', icon: Users },
                { id: 'analytics', label: 'Analytics', icon: TrendingUp }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id as any)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                    activeSection === id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome back, {dashboardData.company.manager}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your talent initiatives and track impact across renewable energy education
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Students Reached</CardTitle>
                <Users className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboardData.engagement.studentsReached}</div>
                <p className="text-xs text-gray-600 dark:text-gray-400">+23% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Content Views</CardTitle>
                <BookOpen className="h-4 w-4 text-emerald-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboardData.engagement.contentViews}</div>
                <p className="text-xs text-gray-600 dark:text-gray-400">+156 this week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Programs</CardTitle>
                <Calendar className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboardData.currentPrograms.length}</div>
                <p className="text-xs text-gray-600 dark:text-gray-400">2 workshops, 1 internship</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Talent Hired</CardTitle>
                <Award className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboardData.talentPipeline.hired}</div>
                <p className="text-xs text-gray-600 dark:text-gray-400">From internship program</p>
              </CardContent>
            </Card>
          </div>

          {/* Current Programs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Briefcase className="h-5 w-5" />
                  <span>Active Programs</span>
                </CardTitle>
                <CardDescription>Your current initiatives and their status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {dashboardData.currentPrograms.map((program) => (
                  <div key={program.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {program.type === 'workshop' && <Video className="h-4 w-4 text-blue-600" />}
                      {program.type === 'internship' && <UserPlus className="h-4 w-4 text-green-600" />}
                      {program.type === 'content' && <BookOpen className="h-4 w-4 text-purple-600" />}
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{program.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{program.participants} participants</p>
                      </div>
                    </div>
                    <Badge variant={program.status === 'Active' ? 'default' : 'secondary'}>
                      {program.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>Talent Pipeline</span>
                </CardTitle>
                <CardDescription>Track your recruitment funnel progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Applications Received</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{dashboardData.talentPipeline.applicants}</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Shortlisted Candidates</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{dashboardData.talentPipeline.shortlisted}</span>
                    </div>
                    <Progress value={(dashboardData.talentPipeline.shortlisted / dashboardData.talentPipeline.applicants) * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Successfully Hired</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{dashboardData.talentPipeline.hired}</span>
                    </div>
                    <Progress value={(dashboardData.talentPipeline.hired / dashboardData.talentPipeline.applicants) * 100} className="h-2" />
                  </div>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  Post New Internship
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* CSR Impact Report */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>CSR Impact Report</span>
              </CardTitle>
              <CardDescription>Your contribution to renewable energy education and talent development</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">₹{(dashboardData.csrImpact.totalInvestment / 100000).toFixed(1)}L</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total CSR Investment</p>
                </div>
                <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-emerald-600">{dashboardData.csrImpact.studentsImpacted}</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Students Impacted</p>
                </div>
                <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{dashboardData.csrImpact.skillsDelivered}</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Skills Delivered</p>
                </div>
              </div>
              <div className="flex justify-center mt-6">
                <Button>Download Detailed Report</Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  // Render specific sections
  if (activeSection === 'talent') {
    return <TalentPool />;
  }

  // Other sections would be implemented here
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)} Section
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          This section is under development. Features will include comprehensive tools for {activeSection}.
        </p>
        <Button onClick={() => setActiveSection('dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}