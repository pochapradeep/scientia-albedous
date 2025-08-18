import { useState } from "react";
import { Users, BookOpen, Award, TrendingUp, Calendar, MapPin, Building, GraduationCap, BarChart3, Settings } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { logoutAndRedirect } from "@/lib/utils";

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
            <div>
              <Button variant="outline" className="bg-white/10 hover:bg-white/20 border-white" onClick={() => logoutAndRedirect("/")}>Logout</Button>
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
            {/* Bulk Enrollment Tools */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Bulk Upload</CardTitle>
                  <CardDescription>Register students efficiently</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full mb-3 bg-emerald-600 hover:bg-emerald-700">
                    Upload Student Data
                  </Button>
                  <p className="text-sm text-gray-600">CSV template with 575 students from Year 2 & 3</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Setup Configuration</CardTitle>
                  <CardDescription>IT team coordination</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full mb-3 bg-blue-600 hover:bg-blue-700">
                    Schedule Setup Call
                  </Button>
                  <p className="text-sm text-gray-600">Configure access for students and 15 faculty</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Freemium Access</CardTitle>
                  <CardDescription>Cost-effective validation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">₹0</div>
                    <p className="text-sm text-gray-600">Monthly cost for pilot program</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enrollment Statistics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Enrollment Progress</CardTitle>
                  <CardDescription>
                    Student sign-ups tracked from first week implementation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Week 1 - Initial Launch</span>
                      <span className="font-semibold">50 students</span>
                    </div>
                    <Progress value={9} />
                    
                    <div className="flex justify-between items-center">
                      <span>Week 2-4 - Faculty Promotion</span>
                      <span className="font-semibold">285 students</span>
                    </div>
                    <Progress value={50} />
                    
                    <div className="flex justify-between items-center">
                      <span>Month 2 - Competitive Environment</span>
                      <span className="font-semibold">680 students</span>
                    </div>
                    <Progress value={75} />
                    
                    <div className="flex justify-between items-center">
                      <span>Current - Year 4 Extension</span>
                      <span className="font-semibold">1,015 students</span>
                    </div>
                    <Progress value={100} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Department Leadership</CardTitle>
                  <CardDescription>
                    Ms. Swati Panda leading Chemical Engineering integration
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Chemical Engineering (Ms. Swati)</span>
                      <span className="font-semibold">320 students (95%)</span>
                    </div>
                    <Progress value={95} />
                    
                    <div className="flex justify-between items-center">
                      <span>Mechanical Engineering</span>
                      <span className="font-semibold">285 students (78%)</span>
                    </div>
                    <Progress value={78} />
                    
                    <div className="flex justify-between items-center">
                      <span>Electrical Engineering</span>
                      <span className="font-semibold">250 students (72%)</span>
                    </div>
                    <Progress value={72} />
                    
                    <div className="flex justify-between items-center">
                      <span>Civil & Other Departments</span>
                      <span className="font-semibold">160 students (55%)</span>
                    </div>
                    <Progress value={55} />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Engagement Strategies */}
            <Card>
              <CardHeader>
                <CardTitle>Equitable Participation Strategies</CardTitle>
                <CardDescription>
                  Addressing Ms. Kavita's concern about ensuring all 575 eligible students participate
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h3 className="font-semibold text-yellow-800 mb-2">Challenge Identified</h3>
                    <p className="text-sm text-yellow-700">40% of students not yet engaged. Need targeted outreach for remaining 35% participation.</p>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-800 mb-2">Faculty Resistance</h3>
                    <p className="text-sm text-blue-700">Some lecturers concerned about technology adoption and increased workload. AI assist support provided.</p>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-800 mb-2">Solution Implemented</h3>
                    <p className="text-sm text-green-700">Monthly awards, social recognition, and competitive class rankings motivating student participation.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Offline Support */}
            <Card>
              <CardHeader>
                <CardTitle>Connectivity Solutions</CardTitle>
                <CardDescription>
                  Robust offline setup options for rural campus connectivity issues
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Offline Content Curation</h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Solar energy modules downloaded for classroom discussion</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Wind power engineering content available offline</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Green hydrogen case studies cached locally</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Technical Support</h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">IT team addresses app crashes and technical issues</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">Live support via AI chatbot with human intervention</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">Platform support team available for immediate assistance</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Faculty Tab */}
          <TabsContent value="faculty" className="space-y-6">
            {/* Training Workshop Management */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Faculty Training</CardTitle>
                  <CardDescription>Online workshops completed</CardDescription>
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
                  <CardDescription>Currently using platform</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold">{dashboardData.facultyEngagement.activeFaculty}</div>
                    <div className="text-sm text-gray-600">Daily active users</div>
                    <Progress value={(dashboardData.facultyEngagement.activeFaculty / dashboardData.facultyEngagement.trainedFaculty) * 100} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Feedback Score</CardTitle>
                  <CardDescription>Faculty satisfaction rating</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold">{dashboardData.facultyEngagement.feedbackScore}/5</div>
                    <div className="text-sm text-gray-600">Average rating</div>
                    <Progress value={dashboardData.facultyEngagement.feedbackScore * 20} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI Assist Usage</CardTitle>
                  <CardDescription>Technology adoption support</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold">89%</div>
                    <div className="text-sm text-gray-600">Using AI teaching support</div>
                    <Progress value={89} />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Training Workshops */}
            <Card>
              <CardHeader>
                <CardTitle>Faculty Training Workshops</CardTitle>
                <CardDescription>
                  Comprehensive training sessions to ease platform adoption and reduce workload concerns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold">Completed Training Sessions</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Platform Introduction Workshop</span>
                          <Badge className="bg-green-600">Completed</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">15 faculty attended • 2-hour session</p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Curriculum Alignment Guide</span>
                          <Badge className="bg-blue-600">Completed</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Solar energy integration • Chemical Engineering focus</p>
                      </div>
                      
                      <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">AI Assistant for Teaching</span>
                          <Badge className="bg-purple-600">Completed</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Reducing workload through automation</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold">Upcoming Training</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Advanced Analytics Workshop</span>
                          <Badge className="bg-orange-600">Scheduled</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Student progress tracking • Next week</p>
                      </div>
                      
                      <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Industry Partnership Facilitation</span>
                          <Badge className="bg-cyan-600">Planned</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Connecting with renewable energy companies</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Faculty Resistance & Solutions */}
            <Card>
              <CardHeader>
                <CardTitle>Addressing Faculty Concerns</CardTitle>
                <CardDescription>
                  Ms. Swati's feedback: Some resistance from faculty due to technology unfamiliarity and workload concerns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <h3 className="font-semibold text-red-800 mb-2">Challenges</h3>
                    <ul className="text-sm text-red-700 space-y-1">
                      <li>• Technology unfamiliarity</li>
                      <li>• Increased workload concerns</li>
                      <li>• Time constraints for training</li>
                      <li>• Integration with existing curriculum</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-800 mb-2">Solutions Implemented</h3>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• AI assist for teaching staff</li>
                      <li>• Step-by-step training videos</li>
                      <li>• Dedicated support hotline</li>
                      <li>• Peer mentoring program</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-800 mb-2">Results</h3>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• 89% faculty now using platform</li>
                      <li>• 4.3/5 satisfaction score</li>
                      <li>• Positive feedback sessions</li>
                      <li>• Reduced setup time by 60%</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Faculty Leaders */}
            <Card>
              <CardHeader>
                <CardTitle>Program Leadership</CardTitle>
                <CardDescription>
                  Key faculty driving the renewable energy education initiative at Shree Vidya Mandir
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg">
                    <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center">
                      <GraduationCap className="h-8 w-8 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">Ms. Swati Panda</h3>
                      <p className="text-gray-600">HOD, Chemical Engineering Department</p>
                      <p className="text-sm text-gray-500">Program Coordinator • 25 years NIT experience • Renewable energy research focus</p>
                      <div className="mt-2 flex space-x-2">
                        <Badge className="bg-purple-600">Program Lead</Badge>
                        <Badge variant="outline">Chemical Engineering</Badge>
                        <Badge variant="outline">Research Publications</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold">320</div>
                      <div className="text-sm text-gray-600">Students Led</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg">
                    <div className="w-16 h-16 bg-emerald-200 rounded-full flex items-center justify-center">
                      <Building className="h-8 w-8 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">Ms. Kavita Patel</h3>
                      <p className="text-gray-600">Principal, Shree Vidya Mandir Engineering College</p>
                      <p className="text-sm text-gray-500">Executive Sponsor • 35 years educational experience • Pioneer in new-age career exposure</p>
                      <div className="mt-2 flex space-x-2">
                        <Badge className="bg-emerald-600">Executive Sponsor</Badge>
                        <Badge variant="outline">Institutional Leadership</Badge>
                        <Badge variant="outline">Strategic Vision</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold">3,000</div>
                      <div className="text-sm text-gray-600">Total Students</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Faculty Feedback System */}
            <Card>
              <CardHeader>
                <CardTitle>Feedback & Continuous Improvement</CardTitle>
                <CardDescription>
                  End-of-term feedback sessions and areas for platform enhancement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Positive Feedback Highlights</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <p className="text-sm text-green-800 font-medium">"Students are more engaged than ever before"</p>
                        <p className="text-xs text-green-600 mt-1">- Chemical Engineering Faculty</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-800 font-medium">"AI assistant significantly reduced my prep time"</p>
                        <p className="text-xs text-blue-600 mt-1">- Mechanical Engineering Faculty</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <p className="text-sm text-purple-800 font-medium">"Industry connections have improved career prospects"</p>
                        <p className="text-xs text-purple-600 mt-1">- Electrical Engineering Faculty</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Improvement Areas Noted</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <p className="text-sm text-yellow-800 font-medium">Request: More hands-on activities</p>
                        <p className="text-xs text-yellow-600 mt-1">Action: Workshop expansion planned</p>
                      </div>
                      <div className="p-3 bg-orange-50 rounded-lg">
                        <p className="text-sm text-orange-800 font-medium">Need: Better offline content access</p>
                        <p className="text-xs text-orange-600 mt-1">Action: Enhanced caching implemented</p>
                      </div>
                      <div className="p-3 bg-red-50 rounded-lg">
                        <p className="text-sm text-red-800 font-medium">Challenge: Time for technology adoption</p>
                        <p className="text-xs text-red-600 mt-1">Action: Simplified interface developed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Programs Tab */}
          <TabsContent value="programs" className="space-y-6">
            {/* Workshop Portal */}
            <Card>
              <CardHeader>
                <CardTitle>Workshop Portal</CardTitle>
                <CardDescription>
                  Search for relevant companies in local region and reach out to conduct workshops for students
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Search Regional Companies
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">
                    Schedule New Workshop
                  </Button>
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    Integration Simulations
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Completed Industry Workshops</h3>
                    <div className="space-y-3">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-green-800">Solar Panel Installation</h4>
                          <Badge className="bg-green-600">Completed</Badge>
                        </div>
                        <p className="text-sm text-green-700">Tata Power • 50 participants • Featured in local newspaper</p>
                        <p className="text-xs text-green-600 mt-1">Ms. Swati very happy with reception - well received by students</p>
                      </div>
                      
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-blue-800">Wind Turbine Maintenance</h4>
                          <Badge className="bg-blue-600">Completed</Badge>
                        </div>
                        <p className="text-sm text-blue-700">Suzlon Energy • 45 participants • Hands-on training</p>
                        <p className="text-xs text-blue-600 mt-1">Enhanced college ranking through industry partnerships</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Upcoming & Scheduled Workshops</h3>
                    <div className="space-y-3">
                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-orange-800">Green Hydrogen Economics</h4>
                          <Badge className="bg-orange-600">Next Week</Badge>
                        </div>
                        <p className="text-sm text-orange-700">NTPC Ltd • 60 participants registered</p>
                        <p className="text-xs text-orange-600 mt-1">Advanced electrolyser technology focus</p>
                      </div>
                      
                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-purple-800">Battery Storage Systems</h4>
                          <Badge className="bg-purple-600">Scheduled</Badge>
                        </div>
                        <p className="text-sm text-purple-700">Adani Green Energy • 40 participants</p>
                        <p className="text-xs text-purple-600 mt-1">Grid integration and energy storage</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Curriculum Integration */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Curriculum Integration Progress</CardTitle>
                  <CardDescription>
                    Ms. Kavita & Ms. Swati integrating ecosystem modules into curriculum
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-emerald-800">Solar Energy Integration</h3>
                      <span className="text-sm font-medium text-emerald-700">68% completion</span>
                    </div>
                    <p className="text-sm text-emerald-700">Chemical Engineering Year 2 • Ms. Swati Panda leading</p>
                    <Progress value={68} className="mt-2" />
                    <p className="text-xs text-emerald-600 mt-1">320 students enrolled in integrated module</p>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-blue-800">Wind Power Engineering</h3>
                      <span className="text-sm font-medium text-blue-700">45% completion</span>
                    </div>
                    <p className="text-sm text-blue-700">Mechanical Engineering Year 3</p>
                    <Progress value={45} className="mt-2" />
                    <p className="text-xs text-blue-600 mt-1">285 students participating</p>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-purple-800">Green Hydrogen Technology</h3>
                      <span className="text-sm font-medium text-purple-700">82% completion</span>
                    </div>
                    <p className="text-sm text-purple-700">Chemical Engineering Year 4 • Advanced Module</p>
                    <Progress value={82} className="mt-2" />
                    <p className="text-xs text-purple-600 mt-1">Ms. Swati's department leading with maximum papers published</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Faculty Workshop Training</CardTitle>
                  <CardDescription>
                    Teaching faculty attending training workshops on platform usage
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h3 className="font-semibold text-yellow-800 mb-2">Curriculum Alignment Guide</h3>
                    <p className="text-sm text-yellow-700">15 faculty completed comprehensive training</p>
                    <p className="text-xs text-yellow-600 mt-1">AI assist support provided to ease adoption</p>
                  </div>
                  
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h3 className="font-semibold text-green-800 mb-2">Admin Dashboard Training</h3>
                    <p className="text-sm text-green-700">IT department monitoring initial student sign-ups</p>
                    <p className="text-xs text-green-600 mt-1">50 students in first week, now 1,015 total</p>
                  </div>
                  
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2">Offline Content Curation</h3>
                    <p className="text-sm text-blue-700">Content prepared for classroom discussions</p>
                    <p className="text-xs text-blue-600 mt-1">Addressing connectivity issues in rural campus</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* National Renewable Energy Olympiad */}
            <Card>
              <CardHeader>
                <CardTitle>National Renewable Energy Olympiad</CardTitle>
                <CardDescription>
                  Ms. Swati facilitating student participation - most engaged 30 students registered for district round
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Olympiad Registration Portal</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Allows individual students to register or schools to register students in bulk on their behalf
                    </p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">30</div>
                        <div className="text-xs text-gray-600">District Participants</div>
                      </div>
                      <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">5</div>
                        <div className="text-xs text-gray-600">State Qualifiers</div>
                      </div>
                      <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">1</div>
                        <div className="text-xs text-gray-600">National Finalist</div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700">
                      Register Students for Next Olympiad
                    </Button>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Success Stories & Recognition</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800">College Newsletter Feature</h4>
                        <p className="text-sm text-green-700">Ms. Kavita directed marketing team to include student success stories with all parents</p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800">Awards & Certificates</h4>
                        <p className="text-sm text-blue-700">Ms. Kavita decided to award badges to consistent performers and Olympiad winners</p>
                      </div>
                      
                      <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800">Extension to Year 4</h4>
                        <p className="text-sm text-purple-700">Ms. Swati recommended extending platform to Year 4 students for internship benefits</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Career Counseling & Mentoring */}
            <Card>
              <CardHeader>
                <CardTitle>Career Counseling & Mentoring Services</CardTitle>
                <CardDescription>
                  Ms. Swati requested career counseling from past students and exclusive parent webinars
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold">Requested Services</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-cyan-50 border border-cyan-200 rounded-lg">
                        <h4 className="font-semibold text-cyan-800">Alumni Mentoring Program</h4>
                        <p className="text-sm text-cyan-700">Career counseling from past students to motivate current students</p>
                      </div>
                      
                      <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <h4 className="font-semibold text-indigo-800">Parent Career Webinar</h4>
                        <p className="text-sm text-indigo-700">Exclusive career opportunity webinar for school parents</p>
                      </div>
                      
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <h4 className="font-semibold text-emerald-800">Renewable Energy Career Guidance</h4>
                        <p className="text-sm text-emerald-700">Specialized guidance towards renewable energy careers</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold">Implementation Status</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-green-800">Alumni Network Setup</span>
                          <Badge className="bg-green-600">In Progress</Badge>
                        </div>
                        <p className="text-sm text-green-700 mt-1">Connecting with renewable energy industry professionals</p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-blue-800">Parent Engagement Program</span>
                          <Badge className="bg-blue-600">Scheduled</Badge>
                        </div>
                        <p className="text-sm text-blue-700 mt-1">Monthly webinars featuring industry experts</p>
                      </div>
                      
                      <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-orange-800">Career Counseling Portal</span>
                          <Badge className="bg-orange-600">Development</Badge>
                        </div>
                        <p className="text-sm text-orange-700 mt-1">One-on-one mentoring sessions platform</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            {/* Key Performance Indicators */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-emerald-500 to-green-600 text-white border-0">
                <CardContent className="p-6 text-center">
                  <BarChart3 className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-3xl font-bold">1,015</div>
                  <div className="text-sm text-emerald-100">Students Enrolled</div>
                  <div className="text-xs text-emerald-200 mt-1">vs. target of 575</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0">
                <CardContent className="p-6 text-center">
                  <BookOpen className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-3xl font-bold">75%</div>
                  <div className="text-sm text-blue-100">Module Completion</div>
                  <div className="text-xs text-blue-200 mt-1">Year 1 achievement</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white border-0">
                <CardContent className="p-6 text-center">
                  <Award className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-3xl font-bold">115</div>
                  <div className="text-sm text-purple-100">Workshop Attendees</div>
                  <div className="text-xs text-purple-200 mt-1">Hands-on experience</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-3xl font-bold">25</div>
                  <div className="text-sm text-orange-100">Industry Placements</div>
                  <div className="text-xs text-orange-200 mt-1">6-month internships</div>
                </CardContent>
              </Card>
            </div>

            {/* End-of-Term Report */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  End-of-Term Report Analysis
                </CardTitle>
                <CardDescription>
                  Comprehensive performance assessment reviewed by Ms. Swati and presented to college board by Ms. Kavita
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-emerald-700">Achievement Highlights</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <div className="text-lg font-bold text-emerald-800">70%</div>
                        <p className="text-sm text-emerald-700">Students completed modules successfully</p>
                      </div>
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="text-lg font-bold text-blue-800">5</div>
                        <p className="text-sm text-blue-700">Olympiad district award winners</p>
                      </div>
                      <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                        <div className="text-lg font-bold text-purple-800">85%</div>
                        <p className="text-sm text-purple-700">Faculty positive feedback rating</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold text-orange-700">Areas for Improvement</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                        <h4 className="font-semibold text-orange-800">More Hands-on Activities</h4>
                        <p className="text-sm text-orange-700">Faculty feedback noted in sessions</p>
                      </div>
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-semibold text-yellow-800">Connectivity Issues</h4>
                        <p className="text-sm text-yellow-700">Rural campus infrastructure challenges</p>
                      </div>
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                        <h4 className="font-semibold text-red-800">Technology Adoption</h4>
                        <p className="text-sm text-red-700">Some faculty still adapting to platform</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold text-green-700">Strategic Alignment</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800">National Sustainability Goals</h4>
                        <p className="text-sm text-green-700">Supporting India's 2030 targets</p>
                      </div>
                      <div className="p-3 bg-cyan-50 border border-cyan-200 rounded-lg">
                        <h4 className="font-semibold text-cyan-800">Industry Readiness</h4>
                        <p className="text-sm text-cyan-700">2+ million renewable energy jobs preparation</p>
                      </div>
                      <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <h4 className="font-semibold text-indigo-800">College Reputation</h4>
                        <p className="text-sm text-indigo-700">Enhanced ranking through innovation</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* India 2030 Alignment */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>India's 2030 Renewable Energy Alignment</CardTitle>
                  <CardDescription>
                    Contributing to national goal of 2+ million renewable energy jobs
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Students with Industry Exposure</span>
                      <span className="font-semibold">115 students</span>
                    </div>
                    <Progress value={82} />
                    <p className="text-xs text-gray-600">Direct hands-on renewable energy experience</p>
                    
                    <div className="flex justify-between items-center">
                      <span>Career Readiness Score</span>
                      <span className="font-semibold">78%</span>
                    </div>
                    <Progress value={78} />
                    <p className="text-xs text-gray-600">Prepared for renewable energy sector employment</p>
                    
                    <div className="flex justify-between items-center">
                      <span>Sustainability Awareness</span>
                      <span className="font-semibold">92%</span>
                    </div>
                    <Progress value={92} />
                    <p className="text-xs text-gray-600">Understanding of climate goals and green technology</p>
                    
                    <div className="flex justify-between items-center">
                      <span>Industry Connection Rate</span>
                      <span className="font-semibold">65%</span>
                    </div>
                    <Progress value={65} />
                    <p className="text-xs text-gray-600">Students connected with renewable energy companies</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>College Board Presentation</CardTitle>
                  <CardDescription>
                    Ms. Kavita & Ms. Swati's presentation highlighting program alignment with national priorities
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-lg">
                    <h3 className="font-semibold text-emerald-800">Program Success Metrics</h3>
                    <ul className="text-sm text-emerald-700 mt-2 space-y-1">
                      <li>• 176% enrollment vs. initial target (1,015 vs 575)</li>
                      <li>• 75% module completion rate in Year 1</li>
                      <li>• 30 Olympiad participants, 5 state qualifiers</li>
                      <li>• 25 students secured 6-month internships</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg">
                    <h3 className="font-semibold text-blue-800">National Sustainability Impact</h3>
                    <ul className="text-sm text-blue-700 mt-2 space-y-1">
                      <li>• Supporting India's renewable energy workforce development</li>
                      <li>• Aligning curriculum with 2030 climate targets</li>
                      <li>• Producing job-ready graduates for green economy</li>
                      <li>• Contributing to 2+ million renewable energy jobs goal</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg">
                    <h3 className="font-semibold text-purple-800">Strategic Recommendations</h3>
                    <ul className="text-sm text-purple-700 mt-2 space-y-1">
                      <li>• Expand program to all engineering departments</li>
                      <li>• Increase industry partnership agreements</li>
                      <li>• Establish renewable energy research center</li>
                      <li>• Apply for government sustainability grants</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Success Stories & Recognition */}
            <Card>
              <CardHeader>
                <CardTitle>Recognition & Media Coverage</CardTitle>
                <CardDescription>
                  Public recognition and media attention enhancing college reputation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold">Media Coverage & Publications</h3>
                    <div className="space-y-3">
                      <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-lg">
                        <h3 className="font-semibold text-emerald-800">College Newsletter Feature</h3>
                        <p className="text-sm text-emerald-700 mt-1">
                          Ms. Kavita directed marketing team - Student success stories shared with all parents
                        </p>
                        <p className="text-xs text-emerald-600 mt-1">Quarterly publication reaching 3,000 families</p>
                      </div>
                      
                      <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg">
                        <h3 className="font-semibold text-blue-800">Local Newspaper Coverage</h3>
                        <p className="text-sm text-blue-700 mt-1">
                          Tata Power workshop participation covered in regional media
                        </p>
                        <p className="text-xs text-blue-600 mt-1">Enhanced visibility in Andhra Pradesh education sector</p>
                      </div>
                      
                      <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg">
                        <h3 className="font-semibold text-purple-800">Research Publications</h3>
                        <p className="text-sm text-purple-700 mt-1">
                          Ms. Swati's department: Maximum papers published in renewable energy
                        </p>
                        <p className="text-xs text-purple-600 mt-1">Partnership with global companies on leading research topics</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold">Awards & Recognition</h3>
                    <div className="space-y-3">
                      <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg">
                        <h3 className="font-semibold text-orange-800">Student Awards & Certificates</h3>
                        <p className="text-sm text-orange-700 mt-1">
                          Ms. Kavita awarded badges to consistent performers and Olympiad winners
                        </p>
                        <p className="text-xs text-orange-600 mt-1">Monthly recognition ceremony for top achievers</p>
                      </div>
                      
                      <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-lg">
                        <h3 className="font-semibold text-red-800">College Ranking Improvement</h3>
                        <p className="text-sm text-red-700 mt-1">
                          International university partnerships boosting institutional reputation
                        </p>
                        <p className="text-xs text-red-600 mt-1">Association with German technical universities</p>
                      </div>
                      
                      <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
                        <h3 className="font-semibold text-green-800">Leadership Recognition</h3>
                        <p className="text-sm text-green-700 mt-1">
                          Ms. Kavita proud of nominated faculty leadership demonstrated by Ms. Swati
                        </p>
                        <p className="text-xs text-green-600 mt-1">Pioneer in exposing students to new-age career options</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Future Expansion Plans */}
            <Card>
              <CardHeader>
                <CardTitle>Future Expansion & Impact Projection</CardTitle>
                <CardDescription>
                  Expanding program benefits to more students and departments based on Year 1 success
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Year 2 Expansion Plans</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800">Year 4 Extension</h4>
                        <p className="text-sm text-blue-700">Ms. Swati recommended extending to Year 4 for internship benefits</p>
                      </div>
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800">All Department Integration</h4>
                        <p className="text-sm text-green-700">Expand beyond Chemical, Mechanical, and Electrical</p>
                      </div>
                      <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                        <h4 className="font-semibold text-purple-800">Advanced Research Center</h4>
                        <p className="text-sm text-purple-700">Dedicated renewable energy research facility</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Projected Impact Metrics</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-emerald-800">Target Students (Year 2)</span>
                          <span className="font-bold text-emerald-800">2,000+</span>
                        </div>
                        <p className="text-xs text-emerald-600 mt-1">Expanding to all engineering students</p>
                      </div>
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-blue-800">Industry Partnerships</span>
                          <span className="font-bold text-blue-800">15+</span>
                        </div>
                        <p className="text-xs text-blue-600 mt-1">Regional renewable energy companies</p>
                      </div>
                      <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-purple-800">Job Placement Rate</span>
                          <span className="font-bold text-purple-800">85%</span>
                        </div>
                        <p className="text-xs text-purple-600 mt-1">Renewable energy sector employment</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}