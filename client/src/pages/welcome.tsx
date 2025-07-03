import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Droplets, BookOpen, ChevronRight, Building2, GraduationCap, Code, Loader2, Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

// Validation schemas
const loginSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const registerSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  grade: z.string().min(1, "Please enter your grade"),
  school: z.string().min(2, "School name must be at least 2 characters"),
});

const industryLoginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const industryRegisterSchema = z.object({
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  contactName: z.string().min(2, "Contact name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  industry: z.string().min(2, "Please specify your industry"),
  role: z.string().min(2, "Please specify your role"),
});

type LoginFormData = z.infer<typeof loginSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;
type IndustryLoginFormData = z.infer<typeof industryLoginSchema>;
type IndustryRegisterFormData = z.infer<typeof industryRegisterSchema>;

export default function Welcome() {
  const [, setLocation] = useLocation();
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();

  // Form instances
  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { 
      username: "", 
      password: "", 
      email: "", 
      name: "", 
      grade: "", 
      school: "DPS Vizag" 
    },
  });

  const industryLoginForm = useForm<IndustryLoginFormData>({
    resolver: zodResolver(industryLoginSchema),
    defaultValues: { email: "", password: "" },
  });

  const industryRegisterForm = useForm<IndustryRegisterFormData>({
    resolver: zodResolver(industryRegisterSchema),
    defaultValues: { 
      companyName: "", 
      contactName: "", 
      email: "", 
      password: "", 
      industry: "Renewable Energy", 
      role: "" 
    },
  });

  // Authentication mutations
  const loginMutation = useMutation({
    mutationFn: async (data: LoginFormData) => {
      const response = await apiRequest("POST", "/api/auth/login", data);
      return await response.json();
    },
    onSuccess: (data: any) => {
      toast({
        title: "Login successful!",
        description: `Welcome back, ${data.user.name}!`,
      });
      localStorage.setItem("user", JSON.stringify(data.user));
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description: error.message || "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (data: RegisterFormData) => {
      const response = await apiRequest("POST", "/api/auth/register", {
        ...data,
        language: "en",
      });
      return await response.json();
    },
    onSuccess: (data: any) => {
      toast({
        title: "Registration successful!",
        description: `Welcome to SCIENTIA, ${data.user.name}!`,
      });
      localStorage.setItem("user", JSON.stringify(data.user));
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Registration failed",
        description: error.message || "Please try again with different details.",
        variant: "destructive",
      });
    },
  });

  const industryLoginMutation = useMutation({
    mutationFn: async (data: IndustryLoginFormData) => {
      // For now, simulate industry login by using regular login for demo
      const response = await apiRequest("POST", "/api/auth/login", {
        username: data.email,
        password: data.password,
      });
      return await response.json();
    },
    onSuccess: (data: any) => {
      toast({
        title: "Login successful!",
        description: `Welcome back to the Industry Portal!`,
      });
      localStorage.setItem("industryUser", JSON.stringify(data.user));
      setLocation("/industry-dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description: "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleStudentModeSelect = () => {
    setSelectedMode("student");
    setShowAuth(true);
  };

  const handleIndustryModeSelect = () => {
    setSelectedMode("industry");
    setShowAuth(true);
  };

  const handleCollegeModeSelect = () => {
    setLocation("/college-auth");
  };

  const handleContinueWithoutLogin = () => {
    // Navigate based on selected mode
    if (selectedMode === "industry") {
      setLocation("/industry-dashboard");
    } else if (selectedMode === "college") {
      setLocation("/dashboard"); // College uses student-like interface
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
                <CardContent>
                  <Form {...loginForm}>
                    <form onSubmit={loginForm.handleSubmit((data) => loginMutation.mutate(data))} className="space-y-4">
                      <FormField
                        control={loginForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Username</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your username" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={loginForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input 
                                  type={showPassword ? "text" : "password"} 
                                  placeholder="Enter your password" 
                                  {...field} 
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                  onClick={() => setShowPassword(!showPassword)}
                                >
                                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </Button>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full bg-emerald-600 hover:bg-emerald-700"
                        disabled={loginMutation.isPending}
                      >
                        {loginMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {loginMutation.isPending ? "Logging in..." : "Login"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="signup">
              <Card>
                <CardHeader>
                  <CardTitle>Join SCIENTIA</CardTitle>
                  <CardDescription>Create your account to start exploring renewable energy</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...registerForm}>
                    <form onSubmit={registerForm.handleSubmit((data) => registerMutation.mutate(data))} className="space-y-4">
                      <FormField
                        control={registerForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your Full Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Username</FormLabel>
                            <FormControl>
                              <Input placeholder="Choose a username" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="student@dps.edu" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
                        name="grade"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Grade/Class</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., 11th Science" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
                        name="school"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>School</FormLabel>
                            <FormControl>
                              <Input placeholder="School Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input 
                                  type={showPassword ? "text" : "password"} 
                                  placeholder="Create a secure password" 
                                  {...field} 
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                  onClick={() => setShowPassword(!showPassword)}
                                >
                                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </Button>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full bg-emerald-600 hover:bg-emerald-700"
                        disabled={registerMutation.isPending}
                      >
                        {registerMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {registerMutation.isPending ? "Creating Account..." : "Create Account"}
                      </Button>
                    </form>
                  </Form>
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
                <CardContent>
                  <Form {...industryLoginForm}>
                    <form onSubmit={industryLoginForm.handleSubmit((data) => industryLoginMutation.mutate(data))} className="space-y-4">
                      <FormField
                        control={industryLoginForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="industry@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                            <p className="text-xs text-gray-500">Try: industry@example.com</p>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={industryLoginForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input 
                                  type={showPassword ? "text" : "password"} 
                                  placeholder="Enter your password" 
                                  {...field} 
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                  onClick={() => setShowPassword(!showPassword)}
                                >
                                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </Button>
                              </div>
                            </FormControl>
                            <FormMessage />
                            <p className="text-xs text-gray-500">Try: industry123</p>
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full bg-blue-600 hover:bg-blue-700"
                        disabled={industryLoginMutation.isPending}
                      >
                        {industryLoginMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {industryLoginMutation.isPending ? "Logging in..." : "Login to Industry Portal"}
                      </Button>
                    </form>
                  </Form>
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
                    <Input id="manager-name" placeholder="e.g., Arjun Reddy" />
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

  if (showAuth && selectedMode === "college") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Droplets className="h-8 w-8 text-purple-600" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">SCIENTIA</h1>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">College Portal</h2>
            <p className="text-gray-600 dark:text-gray-400">Access institutional renewable energy programs</p>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <Card>
                <CardHeader>
                  <CardTitle>College Login</CardTitle>
                  <CardDescription>Access your institution's renewable energy portal</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="college-email">Institution Email</Label>
                    <Input id="college-email" type="email" placeholder="professor@university.edu" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="college-password">Password</Label>
                    <Input id="college-password" type="password" />
                  </div>
                  <Button onClick={handleContinueWithoutLogin} className="w-full bg-purple-600 hover:bg-purple-700">
                    Login to College Portal
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="signup">
              <Card>
                <CardHeader>
                  <CardTitle>Register Your Institution</CardTitle>
                  <CardDescription>Create an institutional account for renewable energy education</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="institution-name">Institution Name</Label>
                    <Input id="institution-name" placeholder="e.g., University of Technology" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-name">Administrator Name</Label>
                    <Input id="admin-name" placeholder="e.g., Prof. Dr. Smith" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="institution-email-signup">Institution Email</Label>
                    <Input id="institution-email-signup" type="email" placeholder="admin@university.edu" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Input id="department" placeholder="e.g., Environmental Engineering" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="college-password-signup">Password</Label>
                    <Input id="college-password-signup" type="password" />
                  </div>
                  <Button onClick={handleContinueWithoutLogin} className="w-full bg-purple-600 hover:bg-purple-700">
                    Create Institution Account
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="text-center">
            <Button
              variant="ghost"
              onClick={handleContinueWithoutLogin}
              className="text-gray-600 dark:text-gray-400 hover:text-purple-600"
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
        <div className="text-center mb-20">
          <div className="flex items-center justify-center space-x-3 mb-8">
            <div className="relative">
              <Droplets className="h-16 w-16 text-blue-600 drop-shadow-lg" />
              <div className="absolute inset-0 bg-blue-200 rounded-full blur-xl opacity-30"></div>
            </div>
            <h1 className="text-6xl font-bold bg-gradient-to-r from-emerald-600 via-blue-600 to-emerald-500 bg-clip-text text-transparent">
              SCIENTIA
            </h1>
          </div>
          <p className="text-2xl text-gray-700 dark:text-gray-200 max-w-3xl mx-auto leading-relaxed font-light">
            A gamified renewable energy learning ecosystem powered by AI, designed to inspire the next generation of sustainable technology leaders
          </p>
        </div>

        {/* Main Content Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mt-16">
          {/* Left Side - Vision */}
          <div className="space-y-8">
            <div className="relative mt-20">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl blur-sm opacity-20"></div>
              <div className="relative bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-12 shadow-2xl">
                <h2 className="text-4xl font-bold text-white mb-8 flex items-center">
                  <div className="w-3 h-10 bg-white rounded-full mr-4"></div>
                  Our Vision
                </h2>
                <div className="space-y-8 text-emerald-50">
                  <p className="text-xl leading-relaxed font-medium">
                    SCIENTIA transforms renewable energy education through innovative technology and community collaboration, empowering students and industry professionals with cutting-edge knowledge and practical skills.
                  </p>
                  <p className="text-xl leading-relaxed font-medium">
                    Our platform bridges academic learning with industry application, creating a dynamic ecosystem where AI-driven personalization and gamified experiences build tomorrow's renewable energy leaders for India's green transformation.
                  </p>
                  <p className="text-xl leading-relaxed font-semibold text-white">
                    Join us in democratizing renewable energy education and creating sustainable solutions for tomorrow's challenges.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Modes */}
          <div className="space-y-8">
            <div className="text-center pt-4">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-3">
                Choose Your Access
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Select your preferred way to explore SCIENTIA
              </p>
            </div>
            
            <div className="grid gap-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                <Card className="relative cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 border-emerald-200 hover:border-emerald-400 dark:hover:border-emerald-400 transform hover:-translate-y-1 bg-white/80 backdrop-blur-sm"
                      onClick={handleStudentModeSelect}>
                  <CardHeader className="text-center pb-4">
                    <div className="flex items-center justify-center space-x-3 mb-3">
                      <div className="relative">
                        <BookOpen className="h-10 w-10 text-emerald-600" />
                        <div className="absolute inset-0 bg-emerald-200 rounded-full blur-md opacity-40"></div>
                      </div>
                      <CardTitle className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                        Student Login
                      </CardTitle>
                    </div>
                    <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                      Full access to learning modules, progress tracking, communities, and AI chatbot
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">Progress tracking & badges</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">School leaderboards</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">Community participation</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">AI-powered learning assistant</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                <Card className="relative cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 border-blue-200 hover:border-blue-400 dark:hover:border-blue-400 transform hover:-translate-y-1 bg-white/80 backdrop-blur-sm"
                      onClick={handleIndustryModeSelect}>
                  <CardHeader className="text-center pb-4">
                    <div className="flex items-center justify-center space-x-3 mb-3">
                      <div className="relative">
                        <Building2 className="h-10 w-10 text-blue-600" />
                        <div className="absolute inset-0 bg-blue-200 rounded-full blur-md opacity-40"></div>
                      </div>
                      <CardTitle className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        Industry Login
                      </CardTitle>
                    </div>
                    <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                      Professional platform for renewable energy companies
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">Talent discovery & recruitment</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">CSR impact tracking</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">Workshop facilitation</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">Content collaboration</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                <Card className="relative cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 border-purple-200 hover:border-purple-400 dark:hover:border-purple-400 transform hover:-translate-y-1 bg-white/80 backdrop-blur-sm"
                      onClick={handleCollegeModeSelect}>
                  <CardHeader className="text-center pb-4">
                    <div className="flex items-center justify-center space-x-3 mb-3">
                      <div className="relative">
                        <GraduationCap className="h-10 w-10 text-purple-600" />
                        <div className="absolute inset-0 bg-purple-200 rounded-full blur-md opacity-40"></div>
                      </div>
                      <CardTitle className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                        College Login
                      </CardTitle>
                    </div>
                    <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                      Institutional platform for universities and educational institutions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">Curriculum integration</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">Student progress analytics</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">Faculty collaboration tools</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full shadow-sm"></div>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">Certification management</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Continue as Guest */}
            <div className="text-center mt-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-400 to-gray-500 rounded-xl blur opacity-20"></div>
                <Button
                  variant="ghost"
                  onClick={() => setLocation("/dashboard")}
                  className="relative bg-white/60 backdrop-blur-sm border border-gray-300 hover:bg-gray-50 hover:border-emerald-400 text-gray-700 hover:text-emerald-700 transition-all duration-300 px-6 py-3 rounded-xl shadow-lg"
                >
                  Continue as Guest
                  <ChevronRight className="h-5 w-5 ml-2" />
                </Button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 font-medium">
                Explore the platform with limited features
              </p>
            </div>
          </div>
        </div>

        {/* Test Credentials */}
        <div className="mt-16 pt-8 border-t border-emerald-200 dark:border-gray-600">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">🧪 Test Credentials</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Use these accounts to test the authentication system</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Student Credentials */}
            <Card className="border-emerald-200 hover:border-emerald-300 transition-colors">
              <CardHeader className="text-center pb-3">
                <CardTitle className="text-sm font-medium text-emerald-600">Student Login</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-lg">
                  <p className="font-mono text-emerald-700 dark:text-emerald-300"><strong>Username:</strong> demo</p>
                  <p className="font-mono text-emerald-700 dark:text-emerald-300"><strong>Password:</strong> demo123</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                  <p className="font-mono text-gray-600 dark:text-gray-400"><strong>Alt:</strong> test / test123</p>
                </div>
              </CardContent>
            </Card>

            {/* Industry Credentials */}
            <Card className="border-blue-200 hover:border-blue-300 transition-colors">
              <CardHeader className="text-center pb-3">
                <CardTitle className="text-sm font-medium text-blue-600">Industry Login</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                  <p className="font-mono text-blue-700 dark:text-blue-300"><strong>Email:</strong> industry@example.com</p>
                  <p className="font-mono text-blue-700 dark:text-blue-300"><strong>Password:</strong> industry123</p>
                </div>
                <div className="text-xs text-gray-500 text-center mt-2">
                  Redirects to Industry Dashboard
                </div>
              </CardContent>
            </Card>

            {/* College Credentials */}
            <Card className="border-purple-200 hover:border-purple-300 transition-colors">
              <CardHeader className="text-center pb-3">
                <CardTitle className="text-sm font-medium text-purple-600">College Access</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
                  <p className="text-purple-700 dark:text-purple-300">Click "College Login" above</p>
                  <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">→ Dedicated college portal</p>
                </div>
                <div className="text-xs text-gray-500 text-center mt-2">
                  Full institutional dashboard
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-20 pt-12 border-t border-emerald-200 dark:border-gray-600">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg font-medium mb-4">
            Designed for the youth • Empowering sustainable technology education
          </p>
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/code-repository")} 
            className="text-sm hover:bg-blue-50 hover:text-blue-700 transition-all duration-300 flex items-center mx-auto"
          >
            <Code className="h-4 w-4 mr-2" />
            View Complete Source Code
          </Button>
        </div>
      </div>
    </div>
  );
}