import { useState } from "react";
import { useLocation } from "wouter";
import { Building, Droplets } from "lucide-react";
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Droplets className="h-8 w-8 text-purple-600" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">SCIENTIA</h1>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">College Portal</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Institutional platform for engineering colleges and universities
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Building className="h-6 w-6 text-purple-600" />
              <CardTitle className="text-center">
                {isLogin ? "College Login" : "Register Institution"}
              </CardTitle>
            </div>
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
                  
                  <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                    Register Institution
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Continue Without Login */}
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Want to explore the platform first?
          </p>
          <Button
            variant="outline"
            onClick={() => navigate("/college-dashboard")}
            className="w-full border-purple-200 text-purple-600 hover:bg-purple-50"
          >
            Continue without Login
          </Button>
        </div>

        {/* Back to Welcome */}
        <div className="text-center">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            ← Back to Welcome
          </Button>
        </div>
      </div>
    </div>
  );
}