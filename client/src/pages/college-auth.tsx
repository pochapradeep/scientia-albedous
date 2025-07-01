import { useState } from "react";
import { useLocation } from "wouter";
import { Building, GraduationCap, Users, BookOpen, Award, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function CollegeAuth() {
  const [, navigate] = useLocation();
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, navigate directly to college dashboard
    navigate("/college-dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <Building className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">College Portal</h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Empower your institution with cutting-edge renewable energy education and industry partnerships
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Benefits */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
                Transform Your Engineering Education
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Join institutions like Shree Vidya Mandir Engineering College in revolutionizing renewable energy education with our comprehensive learning ecosystem.
              </p>
            </div>

            {/* Success Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-gradient-to-br from-emerald-500 to-green-600 text-white border-0">
                <CardContent className="p-4 text-center">
                  <Users className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">1,015+</div>
                  <div className="text-sm text-emerald-100">Students Enrolled</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white border-0">
                <CardContent className="p-4 text-center">
                  <BookOpen className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">75%</div>
                  <div className="text-sm text-blue-100">Completion Rate</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white border-0">
                <CardContent className="p-4 text-center">
                  <Award className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">30</div>
                  <div className="text-sm text-purple-100">Olympiad Participants</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-0">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="h-8 w-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">25</div>
                  <div className="text-sm text-orange-100">Industry Placements</div>
                </CardContent>
              </Card>
            </div>

            {/* Key Features */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <GraduationCap className="h-5 w-5 mr-2" />
                  Platform Features for Educational Institutions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <div>
                      <h3 className="font-semibold">Curriculum Integration</h3>
                      <p className="text-sm text-gray-600">Seamlessly embed renewable energy modules into existing coursework</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2"></div>
                    <div>
                      <h3 className="font-semibold">Faculty Training & Support</h3>
                      <p className="text-sm text-gray-600">Comprehensive workshops and AI-assisted teaching resources</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                    <div>
                      <h3 className="font-semibold">Industry Partnership Portal</h3>
                      <p className="text-sm text-gray-600">Connect students with renewable energy companies for workshops and internships</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <h3 className="font-semibold">Analytics & Progress Tracking</h3>
                      <p className="text-sm text-gray-600">Comprehensive dashboards for monitoring student engagement and outcomes</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                    <div>
                      <h3 className="font-semibold">Olympiad & Competition Support</h3>
                      <p className="text-sm text-gray-600">Bulk registration and preparation for national renewable energy competitions</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <div>
                      <h3 className="font-semibold">Global University Partnerships</h3>
                      <p className="text-sm text-gray-600">Access to certifications from German technical universities</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Success Story */}
            <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200">
              <CardHeader>
                <CardTitle className="text-purple-800">Success Story</CardTitle>
                <CardDescription className="text-purple-600">
                  Shree Vidya Mandir Engineering College, Andhra Pradesh
                </CardDescription>
              </CardHeader>
              <CardContent>
                <blockquote className="text-purple-700 italic">
                  "The renewable energy learning ecosystem has transformed our approach to sustainability education. With Ms. Swati Panda leading the chemical engineering integration, we've seen unprecedented student engagement and industry recognition."
                </blockquote>
                <div className="mt-3 text-sm text-purple-600">
                  — Ms. Kavita Patel, Principal (35 years educational experience)
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Authentication Form */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">
                  {isLogin ? "College Login" : "Register Your Institution"}
                </CardTitle>
                <CardDescription className="text-center">
                  {isLogin 
                    ? "Access your institution's renewable energy dashboard" 
                    : "Join the network of leading engineering colleges"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={isLogin ? "login" : "register"} onValueChange={(value) => setIsLogin(value === "login")}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="register">Register</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="login" className="space-y-4 mt-6">
                    <form onSubmit={handleAuth} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="institution-id">Institution ID</Label>
                        <Input
                          id="institution-id"
                          placeholder="Enter your institution ID"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="admin-email">Administrator Email</Label>
                        <Input
                          id="admin-email"
                          type="email"
                          placeholder="principal@college.edu"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          placeholder="Enter your password"
                          required
                        />
                      </div>
                      
                      <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                        Access College Dashboard
                      </Button>
                    </form>
                  </TabsContent>
                  
                  <TabsContent value="register" className="space-y-4 mt-6">
                    <form onSubmit={handleAuth} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="college-name">College/University Name</Label>
                        <Input
                          id="college-name"
                          placeholder="e.g., ABC Engineering College"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="principal-name">Principal/Dean Name</Label>
                        <Input
                          id="principal-name"
                          placeholder="e.g., Dr. Kavita Patel"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Select required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="andhra-pradesh">Andhra Pradesh</SelectItem>
                            <SelectItem value="telangana">Telangana</SelectItem>
                            <SelectItem value="karnataka">Karnataka</SelectItem>
                            <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                            <SelectItem value="kerala">Kerala</SelectItem>
                            <SelectItem value="maharashtra">Maharashtra</SelectItem>
                            <SelectItem value="gujarat">Gujarat</SelectItem>
                            <SelectItem value="rajasthan">Rajasthan</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="total-students">Total Students</Label>
                          <Input
                            id="total-students"
                            type="number"
                            placeholder="e.g., 3000"
                            required
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="faculty-count">Faculty Count</Label>
                          <Input
                            id="faculty-count"
                            type="number"
                            placeholder="e.g., 45"
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="admin-email-reg">Administrator Email</Label>
                        <Input
                          id="admin-email-reg"
                          type="email"
                          placeholder="principal@college.edu"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="phone">Contact Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="departments">Engineering Departments</Label>
                        <Select required>
                          <SelectTrigger>
                            <SelectValue placeholder="Primary departments" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="chemical">Chemical Engineering</SelectItem>
                            <SelectItem value="mechanical">Mechanical Engineering</SelectItem>
                            <SelectItem value="electrical">Electrical Engineering</SelectItem>
                            <SelectItem value="civil">Civil Engineering</SelectItem>
                            <SelectItem value="computer">Computer Science Engineering</SelectItem>
                            <SelectItem value="multiple">Multiple Departments</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                        Register Institution
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Freemium Notice */}
            <Card className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200">
              <CardContent className="p-4 text-center">
                <h3 className="font-semibold text-emerald-800 mb-2">Subsidized Freemium Model</h3>
                <p className="text-sm text-emerald-700">
                  Start with our affordable freemium tier to validate the platform's potential. 
                  Upgrade as your program grows and succeeds.
                </p>
              </CardContent>
            </Card>

            {/* Support Notice */}
            <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200">
              <CardContent className="p-4 text-center">
                <h3 className="font-semibold text-blue-800 mb-2">Comprehensive Support</h3>
                <p className="text-sm text-blue-700">
                  Setup calls, faculty training workshops, and dedicated support to ensure successful implementation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}