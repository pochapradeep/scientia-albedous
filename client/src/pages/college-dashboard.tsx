import { useState } from "react";
import { Users, BookOpen, Award, TrendingUp, Calendar, MapPin, Building, GraduationCap, BarChart3, Settings } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CollegeDashboardData {
  college: {
    id: number;
    name: string;
    principal: string;
    location: string;
    students: number;
    faculty: number;
    profileImage?: string;
  };
  enrollment: {
    totalStudents: number;
    enrolledStudents: number;
    completionRate: number;
    activeModules: number;
  };
  performance: {
    olympiadParticipants: number;
    workshopsCompleted: number;
    internshipsPlaced: number;
    certificationsEarned: number;
  };
  currentPrograms: {
    id: number;
    title: string;
    type: 'curriculum' | 'workshop' | 'olympiad';
    participants: number;
    status: string;
    completion: number;
  }[];
  facultyEngagement: {
    trainedFaculty: number;
    totalFaculty: number;
    activeFaculty: number;
    feedbackScore: number;
  };
}

export default function CollegeDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const dashboardData: CollegeDashboardData = {
    college: {
      id: 1,
      name: "Shree Vidya Mandir Engineering College",
      principal: "Ms. Kavita Patel",
      location: "Andhra Pradesh, India",
      students: 3000,
      faculty: 45,
      profileImage: "/api/placeholder/80/80"
    },
    enrollment: {
      totalStudents: 575,
      enrolledStudents: 1015,
      completionRate: 75,
      activeModules: 12
    },
    performance: {
      olympiadParticipants: 30,
      workshopsCompleted: 8,
      internshipsPlaced: 25,
      certificationsEarned: 115
    },
    currentPrograms: [
      {
        id: 1,
        title: "Solar Energy Integration - Chemical Engineering",
        type: 'curriculum',
        participants: 85,
        status: 'active',
        completion: 68
      },
      {
        id: 2,
        title: "Green Hydrogen Workshop by Tata Power",
        type: 'workshop',
        participants: 50,
        status: 'completed',
        completion: 100
      },
      {
        id: 3,
        title: "National Renewable Energy Olympiad",
        type: 'olympiad',
        participants: 30,
        status: 'ongoing',
        completion: 45
      }
    ],
    facultyEngagement: {
      trainedFaculty: 15,
      totalFaculty: 45,
      activeFaculty: 12,
      feedbackScore: 4.3
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Building className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{dashboardData.college.name}</h1>
                <p className="text-purple-100">Principal: {dashboardData.college.principal}</p>
                <p className="text-purple-100 text-sm">{dashboardData.college.location}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{dashboardData.enrollment.enrolledStudents}</div>
              <div className="text-purple-100">Students Enrolled</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="enrollment">Enrollment</TabsTrigger>
            <TabsTrigger value="faculty">Faculty</TabsTrigger>
            <TabsTrigger value="programs">Programs</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-emerald-500 to-green-600 text-white border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Total Enrollment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{dashboardData.enrollment.enrolledStudents}</div>
                  <p className="text-emerald-100">out of {dashboardData.enrollment.totalStudents} eligible</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <BookOpen className="h-5 w-5 mr-2" />
                    Module Completion
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{dashboardData.enrollment.completionRate}%</div>
                  <p className="text-blue-100">Average completion rate</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Olympiad Participants
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{dashboardData.performance.olympiadParticipants}</div>
                  <p className="text-purple-100">5 advancing to state level</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Industry Placements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{dashboardData.performance.internshipsPlaced}</div>
                  <p className="text-orange-100">6-month internships secured</p>
                </CardContent>
              </Card>
            </div>

            {/* Current Programs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Active Programs
                </CardTitle>
                <CardDescription>
                  Current renewable energy initiatives and their progress
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboardData.currentPrograms.map((program) => (
                    <div key={program.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <Badge variant={program.type === 'curriculum' ? 'default' : program.type === 'workshop' ? 'secondary' : 'outline'}>
                            {program.type}
                          </Badge>
                          <h3 className="font-semibold">{program.title}</h3>
                        </div>
                        <div className="mt-2 flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                          <span>{program.participants} participants</span>
                          <span>Status: {program.status}</span>
                        </div>
                      </div>
                      <div className="text-right min-w-[100px]">
                        <div className="text-lg font-semibold">{program.completion}%</div>
                        <Progress value={program.completion} className="w-20" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tasks for managing your renewable energy program
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button className="h-auto p-4 justify-start bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700">
                    <Users className="h-5 w-5 mr-2" />
                    <div className="text-left">
                      <div className="font-semibold">Enroll New Students</div>
                      <div className="text-sm opacity-90">Bulk upload student data</div>
                    </div>
                  </Button>
                  <Button className="h-auto p-4 justify-start bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700">
                    <Calendar className="h-5 w-5 mr-2" />
                    <div className="text-left">
                      <div className="font-semibold">Schedule Workshop</div>
                      <div className="text-sm opacity-90">Connect with industry partners</div>
                    </div>
                  </Button>
                  <Button className="h-auto p-4 justify-start bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700">
                    <Award className="h-5 w-5 mr-2" />
                    <div className="text-left">
                      <div className="font-semibold">Register for Olympiad</div>
                      <div className="text-sm opacity-90">Bulk student registration</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enrollment Tab */}
          <TabsContent value="enrollment" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Enrollment Statistics</CardTitle>
                  <CardDescription>
                    Student participation across different years and departments
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Year 2 Students</span>
                      <span className="font-semibold">285 enrolled</span>
                    </div>
                    <Progress value={75} />
                    
                    <div className="flex justify-between items-center">
                      <span>Year 3 Students</span>
                      <span className="font-semibold">290 enrolled</span>
                    </div>
                    <Progress value={78} />
                    
                    <div className="flex justify-between items-center">
                      <span>Year 4 Students (Extended)</span>
                      <span className="font-semibold">440 enrolled</span>
                    </div>
                    <Progress value={65} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Department Participation</CardTitle>
                  <CardDescription>
                    Enrollment by engineering departments
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Chemical Engineering</span>
                      <span className="font-semibold">320 students</span>
                    </div>
                    <Progress value={85} />
                    
                    <div className="flex justify-between items-center">
                      <span>Mechanical Engineering</span>
                      <span className="font-semibold">285 students</span>
                    </div>
                    <Progress value={72} />
                    
                    <div className="flex justify-between items-center">
                      <span>Electrical Engineering</span>
                      <span className="font-semibold">250 students</span>
                    </div>
                    <Progress value={68} />
                    
                    <div className="flex justify-between items-center">
                      <span>Other Departments</span>
                      <span className="font-semibold">160 students</span>
                    </div>
                    <Progress value={55} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Faculty Tab */}
          <TabsContent value="faculty" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Faculty Training</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold">{dashboardData.facultyEngagement.trainedFaculty}</div>
                    <div className="text-sm text-gray-600">out of {dashboardData.facultyEngagement.totalFaculty} faculty trained</div>
                    <Progress value={(dashboardData.facultyEngagement.trainedFaculty / dashboardData.facultyEngagement.totalFaculty) * 100} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Active Faculty</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold">{dashboardData.facultyEngagement.activeFaculty}</div>
                    <div className="text-sm text-gray-600">Currently using platform</div>
                    <Progress value={(dashboardData.facultyEngagement.activeFaculty / dashboardData.facultyEngagement.trainedFaculty) * 100} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Feedback Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold">{dashboardData.facultyEngagement.feedbackScore}/5</div>
                    <div className="text-sm text-gray-600">Average faculty satisfaction</div>
                    <Progress value={dashboardData.facultyEngagement.feedbackScore * 20} />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Faculty Leaders */}
            <Card>
              <CardHeader>
                <CardTitle>Program Leaders</CardTitle>
                <CardDescription>
                  Faculty members leading the renewable energy initiative
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg">
                    <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                      <GraduationCap className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">Ms. Swati Panda</h3>
                      <p className="text-gray-600">HOD, Chemical Engineering Department</p>
                      <p className="text-sm text-gray-500">Program Coordinator • 25 years NIT experience</p>
                    </div>
                    <Badge variant="secondary">Program Lead</Badge>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg">
                    <div className="w-12 h-12 bg-emerald-200 rounded-full flex items-center justify-center">
                      <Building className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">Ms. Kavita Patel</h3>
                      <p className="text-gray-600">Principal</p>
                      <p className="text-sm text-gray-500">Executive Sponsor • 35 years educational experience</p>
                    </div>
                    <Badge variant="secondary">Executive Sponsor</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Programs Tab */}
          <TabsContent value="programs" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Industry Workshops</CardTitle>
                  <CardDescription>
                    Hands-on sessions with renewable energy companies
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Solar Panel Installation</h3>
                      <Badge>Completed</Badge>
                    </div>
                    <p className="text-sm text-gray-600">Tata Power • 50 participants</p>
                    <p className="text-sm text-gray-500">Featured in local newspaper</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Green Hydrogen Economics</h3>
                      <Badge variant="outline">Scheduled</Badge>
                    </div>
                    <p className="text-sm text-gray-600">NTPC Ltd • 60 participants</p>
                    <p className="text-sm text-gray-500">Next week</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Curriculum Integration</CardTitle>
                  <CardDescription>
                    Modules embedded in regular coursework
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Solar Energy Systems</h3>
                      <span className="text-sm font-medium">68% completion</span>
                    </div>
                    <p className="text-sm text-gray-600">Chemical Engineering Year 2</p>
                    <Progress value={68} className="mt-2" />
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Wind Power Engineering</h3>
                      <span className="text-sm font-medium">45% completion</span>
                    </div>
                    <p className="text-sm text-gray-600">Mechanical Engineering Year 3</p>
                    <Progress value={45} className="mt-2" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Olympiad Section */}
            <Card>
              <CardHeader>
                <CardTitle>National Renewable Energy Olympiad</CardTitle>
                <CardDescription>
                  Student participation and achievements in national competition
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg">
                    <div className="text-3xl font-bold text-orange-600">30</div>
                    <div className="text-sm text-gray-600">District Participants</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600">5</div>
                    <div className="text-sm text-gray-600">State Qualifiers</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600">1</div>
                    <div className="text-sm text-gray-600">National Finalist</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Impact Metrics
                  </CardTitle>
                  <CardDescription>
                    Alignment with India's 2030 renewable energy goals
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Students with Industry Exposure</span>
                      <span className="font-semibold">115 students</span>
                    </div>
                    <Progress value={82} />
                    
                    <div className="flex justify-between items-center">
                      <span>Career Readiness Score</span>
                      <span className="font-semibold">78%</span>
                    </div>
                    <Progress value={78} />
                    
                    <div className="flex justify-between items-center">
                      <span>Sustainability Awareness</span>
                      <span className="font-semibold">92%</span>
                    </div>
                    <Progress value={92} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Success Stories</CardTitle>
                  <CardDescription>
                    Student achievements and recognition
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-lg">
                    <h3 className="font-semibold text-emerald-800">College Newsletter Feature</h3>
                    <p className="text-sm text-emerald-700 mt-1">
                      Student success stories published for all parents
                    </p>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg">
                    <h3 className="font-semibold text-blue-800">Local Newspaper Coverage</h3>
                    <p className="text-sm text-blue-700 mt-1">
                      Workshop participation covered in regional media
                    </p>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg">
                    <h3 className="font-semibold text-purple-800">College Ranking Improvement</h3>
                    <p className="text-sm text-purple-700 mt-1">
                      International university partnerships boost reputation
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}