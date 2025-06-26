import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Droplets, Zap, Users, BookOpen, ChevronRight, Leaf, Building2 } from "lucide-react";

export default function Welcome() {
  const [, setLocation] = useLocation();
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [showAuth, setShowAuth] = useState(false);

  const handleStudentModeSelect = () => {
    setSelectedMode("student");
    setShowAuth(true);
  };

  const handleIndustryModeSelect = () => {
    setSelectedMode("industry");
    setShowAuth(true);
  };

  const handleContinueWithoutLogin = () => {
    // Navigate based on selected mode
    if (selectedMode === "industry") {
      setLocation("/industry-dashboard");
    } else {
      setLocation("/dashboard");
    }
  };

  if (showAuth && selectedMode === "student") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-100 to-blue-100 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Droplets className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">SCIENTIA</h1>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Student Portal</h2>
            <p className="text-gray-600 dark:text-gray-400">Access your renewable energy learning journey</p>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <Card>
                <CardHeader>
                  <CardTitle>Welcome Back</CardTitle>
                  <CardDescription>Enter your credentials to continue learning</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="student@dps.edu" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" />
                  </div>
                  <Button onClick={handleContinueWithoutLogin} className="w-full bg-emerald-600 hover:bg-emerald-700">
                    Login
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="signup">
              <Card>
                <CardHeader>
                  <CardTitle>Join SCIENTIA</CardTitle>
                  <CardDescription>Create your account to start exploring renewable energy</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullname">Full Name</Label>
                    <Input id="fullname" placeholder="Your Name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email-signup">Email</Label>
                    <Input id="email-signup" type="email" placeholder="student@dps.edu" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="class">Class</Label>
                    <Input id="class" placeholder="e.g., 11th Science" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-signup">Password</Label>
                    <Input id="password-signup" type="password" />
                  </div>
                  <Button onClick={handleContinueWithoutLogin} className="w-full bg-emerald-600 hover:bg-emerald-700">
                    Create Account
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="text-center">
            <Button
              variant="ghost"
              onClick={handleContinueWithoutLogin}
              className="text-gray-600 dark:text-gray-400 hover:text-emerald-600"
            >
              Continue without login
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>

          <div className="text-center">
            <Button
              variant="outline"
              onClick={() => setShowAuth(false)}
              className="text-sm"
            >
              ← Back to mode selection
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (showAuth && selectedMode === "industry") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 to-emerald-100 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Droplets className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">SCIENTIA</h1>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Industry Portal</h2>
            <p className="text-gray-600 dark:text-gray-400">Partner with us to build renewable energy talent</p>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <Card>
                <CardHeader>
                  <CardTitle>Industry Partner Login</CardTitle>
                  <CardDescription>Access your company dashboard and talent management tools</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="company-email">Company Email</Label>
                    <Input id="company-email" type="email" placeholder="manager@greenfuture.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry-password">Password</Label>
                    <Input id="industry-password" type="password" />
                  </div>
                  <Button onClick={handleContinueWithoutLogin} className="w-full bg-blue-600 hover:bg-blue-700">
                    Login
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="signup">
              <Card>
                <CardHeader>
                  <CardTitle>Join as Industry Partner</CardTitle>
                  <CardDescription>Create your company profile to start talent collaboration</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="manager-name">Manager Name</Label>
                    <Input id="manager-name" placeholder="e.g., Arjun Sharma" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-name">Company Name</Label>
                    <Input id="company-name" placeholder="e.g., GreenFuture Innovations" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-email-signup">Company Email</Label>
                    <Input id="company-email-signup" type="email" placeholder="manager@greenfuture.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-role">Your Role</Label>
                    <Input id="company-role" placeholder="e.g., Senior Manager" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry-password-signup">Password</Label>
                    <Input id="industry-password-signup" type="password" />
                  </div>
                  <Button onClick={handleContinueWithoutLogin} className="w-full bg-blue-600 hover:bg-blue-700">
                    Create Company Account
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="text-center">
            <Button
              variant="ghost"
              onClick={handleContinueWithoutLogin}
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600"
            >
              Continue without login
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>

          <div className="text-center">
            <Button
              variant="outline"
              onClick={() => setShowAuth(false)}
              className="text-sm"
            >
              ← Back to mode selection
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 to-blue-100 dark:from-gray-800 dark:to-gray-700">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Droplets className="h-12 w-12 text-blue-600" />
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white">SCIENTIA</h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A gamified renewable energy learning ecosystem powered by AI, designed to inspire the next generation of sustainable technology leaders
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="text-center">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
              <Zap className="h-10 w-10 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Interactive Learning</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Hands-on modules with real-world applications</p>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
              <BookOpen className="h-10 w-10 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI-Powered Chatbot</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Hydro AI mentor for advanced discussions</p>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
              <Users className="h-10 w-10 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Community Learning</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Join renewable energy communities</p>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
              <Leaf className="h-10 w-10 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Gamified Progress</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Earn points, badges, and compete</p>
            </div>
          </div>
        </div>

        {/* Mode Selection */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">Choose Your Learning Mode</h2>
          
          <div className="grid gap-6">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-emerald-500 dark:hover:border-emerald-400"
                  onClick={handleStudentModeSelect}>
              <CardHeader className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                  <CardTitle className="text-xl text-gray-900 dark:text-white">Student Login</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Full access to learning modules, progress tracking, communities, and AI chatbot
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">Progress tracking & badges</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">School leaderboards</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">Community participation</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">AI-powered learning assistant</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-blue-500 dark:hover:border-blue-400"
                  onClick={handleIndustryModeSelect}>
              <CardHeader className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Building2 className="h-8 w-8 text-blue-600" />
                  <CardTitle className="text-xl text-gray-900 dark:text-white">Industry Login</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Professional platform for renewable energy companies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">Content collaboration tools</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">Workshop facilitation</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">Talent recruitment system</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">CSR impact reporting</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <Button
                onClick={handleContinueWithoutLogin}
                variant="outline"
                size="lg"
                className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Continue as Guest
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Explore the platform with limited features
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-400">
            Designed for the youth • Empowering sustainable technology education
          </p>
        </div>
      </div>
    </div>
  );
}