import { useState } from "react";
import { ChevronDown, ChevronRight, Code, Copy, Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const codeFiles = [
  {
    category: "Login Functioning",
    files: [
      {
        name: "Authentication System Overview",
        description: "Complete authentication flow with React Hook Form, Zod validation, and database integration",
        language: "typescript",
        code: `// AUTHENTICATION SYSTEM ARCHITECTURE
// =====================================
// 
// The SCIENTIA platform implements a comprehensive authentication system
// with the following components:
//
// 1. Frontend Forms (React Hook Form + Zod validation)
// 2. Backend API Routes (Express.js with validation)
// 3. Database Storage (PostgreSQL with Drizzle ORM)
// 4. User Session Management (localStorage)
//
// Flow: User Input → Form Validation → API Call → Database → Response → Dashboard Redirect

// Key Features:
// - Real-time form validation with error messages
// - Password visibility toggle
// - Loading states during authentication
// - Toast notifications for success/error feedback
// - Separate student and industry authentication flows
// - Test credentials for easy development testing`
      },
      {
        name: "Frontend Authentication Forms",
        description: "React Hook Form implementation with Zod validation schemas",
        language: "typescript",
        code: `// VALIDATION SCHEMAS
import { z } from "zod";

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

// FORM INSTANCES
const loginForm = useForm<LoginFormData>({
  resolver: zodResolver(loginSchema),
  defaultValues: { username: "", password: "" },
});

const registerForm = useForm<RegisterFormData>({
  resolver: zodResolver(registerSchema),
  defaultValues: { 
    username: "", password: "", email: "", name: "", 
    grade: "", school: "DPS Vizag" 
  },
});

// AUTHENTICATION MUTATIONS
const loginMutation = useMutation({
  mutationFn: async (data: LoginFormData) => {
    const response = await apiRequest("POST", "/api/auth/login", data);
    return await response.json();
  },
  onSuccess: (data: any) => {
    toast({
      title: "Login successful!",
      description: \`Welcome back, \${data.user.name}!\`,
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
});`
      },
      {
        name: "Login Form Component",
        description: "React Hook Form with password visibility toggle and validation",
        language: "typescript", 
        code: `// STUDENT LOGIN FORM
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
</Form>`
      },
      {
        name: "Backend Authentication Routes",
        description: "Express.js API endpoints for login and registration with database integration",
        language: "typescript",
        code: `// AUTH ROUTES IN server/routes.ts
export async function registerRoutes(app: Express): Promise<Server> {
  
  // User Registration
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json({ user: { ...user, password: undefined } });
    } catch (error) {
      res.status(400).json({ error: "Registration failed", details: error });
    }
  });

  // User Login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await storage.getUserByUsername(username);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Update last login timestamp
      await storage.updateUserLastLogin(user.id);
      
      res.json({ user: { ...user, password: undefined } });
    } catch (error) {
      res.status(500).json({ error: "Login failed" });
    }
  });

  // User Profile Endpoint
  app.get("/api/user/:id", async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json({ ...user, password: undefined });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  // ... rest of routes
}`
      },
      {
        name: "Database Storage Operations",
        description: "User management with PostgreSQL and Drizzle ORM",
        language: "typescript",
        code: `// USER STORAGE OPERATIONS IN server/storage.ts
export class DatabaseStorage implements IStorage {
  
  // Get user by ID
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  // Get user by username for login
  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  // Create new user account
  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Update login timestamp
  async updateUserLastLogin(userId: number): Promise<void> {
    await db
      .update(users)
      .set({ lastLoginDate: new Date() })
      .where(eq(users.id, userId));
  }

  // Get complete user dashboard data
  async getUserDashboard(userId: number): Promise<DashboardData> {
    const user = await this.getUser(userId);
    if (!user) throw new Error("User not found");

    const userProgressData = await this.getUserProgress(userId);
    const userBadgesData = await this.getUserBadges(userId);
    
    // Calculate weekly goal progress
    const weeklyGoal = {
      current: userProgressData.length * 25,
      target: 100,
      percentage: Math.min((userProgressData.length * 25 / 100) * 100, 100)
    };

    return {
      user: {
        id: user.id,
        name: user.name,
        points: user.points,
        streak: user.streak,
        profileImage: user.profileImage
      },
      weeklyGoal,
      nextBadge: {
        name: "Hydrogen Pioneer",
        progress: userProgressData.length > 0 ? 75 : 0,
        modulesLeft: Math.max(3 - userProgressData.length, 0)
      }
    };
  }
}`
      },
      {
        name: "Test User Accounts",
        description: "Pre-seeded test accounts for authentication testing",
        language: "typescript",
        code: `// TEST USERS IN server/seed.ts
const sampleUsers = await db.insert(users).values([
  {
    username: "demo",
    password: "demo123", 
    email: "demo@student.com",
    name: "Demo Student",
    grade: "Grade 11-A",
    school: "DPS Vizag",
    language: "en",
    points: 850,
    streak: 3,
    profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
  },
  {
    username: "test",
    password: "test123",
    email: "test@student.com", 
    name: "Test User",
    grade: "Grade 12-C",
    school: "DPS Vizag",
    language: "en",
    points: 450,
    streak: 1,
    profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face"
  },
  {
    username: "industry@example.com",
    password: "industry123",
    email: "industry@example.com",
    name: "Industry Partner", 
    grade: "Professional",
    school: "GreenFuture Innovations",
    language: "en",
    points: 0,
    streak: 0,
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
  }
]).returning();

// USAGE INSTRUCTIONS:
// Student Login: username "demo", password "demo123"
// Industry Login: email "industry@example.com", password "industry123"
// Alternative: username "test", password "test123"`
      }
    ]
  },
  {
    category: "Database Schema",
    files: [
      {
        name: "shared/schema.ts",
        description: "PostgreSQL schema with Drizzle ORM, tables for users, modules, progress tracking",
        language: "typescript",
        code: `import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  grade: text("grade").notNull(),
  school: text("school").notNull(),
  language: text("language").notNull().default("en"),
  points: integer("points").notNull().default(0),
  streak: integer("streak").notNull().default(0),
  lastLoginDate: timestamp("last_login_date"),
  profileImage: text("profile_image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const modules = pgTable("modules", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull(),
  estimatedTime: integer("estimated_time").notNull(),
  points: integer("points").notNull(),
  imageUrl: text("image_url"),
  isLocked: boolean("is_locked").notNull().default(false),
  prerequisiteModuleId: integer("prerequisite_module_id"),
  content: jsonb("content"),
  learningObjectives: text("learning_objectives").array(),
  realWorldApplications: text("real_world_applications").array(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  moduleId: integer("module_id").notNull(),
  progress: integer("progress").notNull().default(0),
  completed: boolean("completed").notNull().default(false),
  score: integer("score"),
  timeSpent: integer("time_spent").notNull().default(0),
  lastAccessedAt: timestamp("last_accessed_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

// Additional tables: lessons, questions, badges, userBadges, challenges, events...
// [Full schema continues with relations and type definitions]`
      }
    ]
  },
  {
    category: "Backend Server",
    files: [
      {
        name: "server/index.ts",
        description: "Express server entry point with middleware and database seeding",
        language: "typescript",
        code: `import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { seedDatabase } from "./seed";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = \`\${req.method} \${path} \${res.statusCode} in \${duration}ms\`;
      if (capturedJsonResponse) {
        logLine += \` :: \${JSON.stringify(capturedJsonResponse)}\`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }
      log(logLine);
    }
  });

  next();
});

(async () => {
  await seedDatabase();
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });

  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = 5000;
  server.listen({ port, host: "0.0.0.0", reusePort: true }, () => {
    log(\`serving on port \${port}\`);
  });
})();`
      },
      {
        name: "server/routes.ts",
        description: "RESTful API endpoints for authentication, modules, progress, chatbot",
        language: "typescript",
        code: `import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertUserProgressSchema } from "@shared/schema";
import { getChatbotResponse } from "./openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json({ user: { ...user, password: undefined } });
    } catch (error) {
      res.status(400).json({ error: "Registration failed", details: error });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await storage.getUserByUsername(username);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      await storage.updateUserLastLogin(user.id);
      res.json({ user: { ...user, password: undefined } });
    } catch (error) {
      res.status(500).json({ error: "Login failed" });
    }
  });

  // User dashboard data
  app.get("/api/user/:id/dashboard", async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const dashboard = await storage.getUserDashboard(userId);
      res.json(dashboard);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard data" });
    }
  });

  // Learning modules
  app.get("/api/modules", async (req, res) => {
    try {
      const modules = await storage.getModules();
      res.json(modules);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch modules" });
    }
  });

  // Progress tracking
  app.post("/api/progress", async (req, res) => {
    try {
      const progressData = insertUserProgressSchema.parse(req.body);
      const progress = await storage.updateProgress(progressData);
      res.json(progress);
    } catch (error) {
      res.status(400).json({ error: "Failed to update progress", details: error });
    }
  });

  // AI Chatbot endpoint
  app.post("/api/chatbot", async (req, res) => {
    try {
      const { message, conversationHistory, userId } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ message: "Message is required" });
      }

      let userContext = null;
      if (userId) {
        try {
          const user = await storage.getUser(userId);
          const userProgress = await storage.getUserProgress(userId);
          const userBadges = await storage.getUserBadges(userId);
          const dashboardData = await storage.getUserDashboard(userId);
          
          userContext = { user, progress: userProgress, badges: userBadges, dashboard: dashboardData };
        } catch (contextError) {
          console.log("Could not fetch user context:", contextError);
        }
      }

      const reply = await getChatbotResponse(message, conversationHistory, userContext);
      res.json({ reply });
    } catch (error: any) {
      console.error("Chatbot error:", error);
      res.status(500).json({ 
        message: "Sorry, I'm having trouble responding right now. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}`
      },
      {
        name: "server/storage.ts",
        description: "Database operations layer with user management, progress tracking, events",
        language: "typescript",
        code: `import { users, modules, userProgress, badges, userBadges, challenges, events } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";
import { DashboardData, LeaderboardEntry, ModuleWithProgress } from "@/lib/types";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(insertUser: InsertUser): Promise<User>;
  updateUserLastLogin(userId: number): Promise<void>;
  getUserDashboard(userId: number): Promise<DashboardData>;
  getModules(): Promise<ModuleWithProgress[]>;
  getUserProgress(userId: number): Promise<UserProgress[]>;
  updateProgress(progressData: InsertUserProgress): Promise<UserProgress>;
  getUserBadges(userId: number): Promise<Achievement[]>;
  getLeaderboard(limit: number): Promise<LeaderboardEntry[]>;
  getUpcomingEvents(): Promise<UpcomingEvent[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getUserDashboard(userId: number): Promise<DashboardData> {
    const user = await this.getUser(userId);
    if (!user) throw new Error("User not found");

    // Get user progress for current module
    const userProgressData = await db
      .select()
      .from(userProgress)
      .where(and(eq(userProgress.userId, userId), eq(userProgress.completed, false)))
      .orderBy(desc(userProgress.lastAccessedAt))
      .limit(1);

    let currentModule = undefined;
    if (userProgressData.length > 0) {
      const moduleData = await db
        .select()
        .from(modules)
        .where(eq(modules.id, userProgressData[0].moduleId))
        .limit(1);
      
      if (moduleData.length > 0) {
        currentModule = {
          id: moduleData[0].id,
          title: moduleData[0].title,
          progress: userProgressData[0].progress
        };
      }
    }

    return {
      user: {
        id: user.id,
        name: user.name,
        points: user.points,
        streak: user.streak,
        profileImage: user.profileImage || undefined
      },
      weeklyGoal: { current: 4, target: 7, percentage: 57 },
      nextBadge: { name: "Hydrogen Hero", progress: 80, modulesLeft: 1 },
      currentModule
    };
  }

  async getModules(): Promise<ModuleWithProgress[]> {
    const moduleData = await db.select().from(modules);
    
    return moduleData.map(module => ({
      id: module.id,
      title: module.title,
      description: module.description,
      category: module.category,
      difficulty: module.difficulty,
      estimatedTime: module.estimatedTime,
      points: module.points,
      imageUrl: module.imageUrl || undefined,
      isLocked: module.isLocked,
      progress: 0,
      completed: false
    }));
  }

  // Additional methods for progress tracking, badges, events...
}

export const storage = new DatabaseStorage();`
      }
    ]
  },
  {
    category: "Frontend React App",
    files: [
      {
        name: "client/src/App.tsx",
        description: "Main React app with routing for multi-mode platform",
        language: "typescript",
        code: `import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Welcome from "@/pages/welcome";
import Dashboard from "@/pages/dashboard";
import IndustryDashboard from "@/pages/industry-dashboard";
import About from "@/pages/about";
import Community from "@/pages/community";
import Chatbot from "@/pages/chatbot";
import ModuleDetail from "@/pages/module-detail";
import Workshops from "@/pages/workshops";
import TalentPool from "@/pages/talent-pool";
import SponsorshipPackages from "@/pages/sponsorship-packages";
import Partnerships from "@/pages/partnerships";
import CollegeAuth from "@/pages/college-auth";
import CollegeDashboard from "@/pages/college-dashboard";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Welcome} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/industry-dashboard" component={IndustryDashboard} />
      <Route path="/community" component={Community} />
      <Route path="/workshops" component={Workshops} />
      <Route path="/talent-pool" component={TalentPool} />
      <Route path="/sponsorship-packages" component={SponsorshipPackages} />
      <Route path="/partnerships" component={Partnerships} />
      <Route path="/college-auth" component={CollegeAuth} />
      <Route path="/college-dashboard" component={CollegeDashboard} />
      <Route path="/chatbot" component={Chatbot} />
      <Route path="/about" component={About} />
      <Route path="/module/:id" component={ModuleDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;`
      },
      {
        name: "client/src/pages/welcome.tsx",
        description: "Multi-mode welcome page with student, industry, and college login options",
        language: "typescript",
        code: `import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Droplets, BookOpen, ChevronRight, Building2, GraduationCap } from "lucide-react";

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

  const handleCollegeModeSelect = () => {
    setLocation("/college-auth");
  };

  const handleContinueWithoutLogin = () => {
    if (selectedMode === "industry") {
      setLocation("/industry-dashboard");
    } else if (selectedMode === "college") {
      setLocation("/dashboard");
    } else {
      setLocation("/dashboard");
    }
  };

  // Student Authentication Form
  if (showAuth && selectedMode === "student") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-100 to-blue-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Droplets className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">SCIENTIA</h1>
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Student Portal</h2>
            <p className="text-gray-600">Access your renewable energy learning journey</p>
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
          </Tabs>
        </div>
      </div>
    );
  }

  // Industry Authentication Form
  if (showAuth && selectedMode === "industry") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Building2 className="h-8 w-8 text-orange-600" />
              <h1 className="text-3xl font-bold text-gray-900">SCIENTIA</h1>
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Industry Portal</h2>
            <p className="text-gray-600">Corporate renewable energy platform</p>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <Card>
                <CardHeader>
                  <CardTitle>Industry Login</CardTitle>
                  <CardDescription>Access your corporate dashboard</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="company-email">Company Email</Label>
                    <Input id="company-email" type="email" placeholder="arjun@greenfuture.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" />
                  </div>
                  <Button onClick={handleContinueWithoutLogin} className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
                    Access Dashboard
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    );
  }

  // Main Welcome Screen with Mode Selection
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <div className="flex items-center justify-center py-8">
        <div className="flex items-center space-x-3">
          <Droplets className="h-10 w-10 text-blue-600" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            SCIENTIA
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Welcome to the Future of Renewable Energy Education
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A comprehensive gamified learning ecosystem empowering students, industry professionals, 
            and educational institutions to explore Green Hydrogen technology and sustainable energy solutions.
          </p>
        </div>

        {/* Mode Selection Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Student Mode */}
          <Card className="hover:shadow-xl transition-shadow cursor-pointer border-2 hover:border-emerald-300" onClick={handleStudentModeSelect}>
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl">Student Login</CardTitle>
              <CardDescription>High school students learning renewable energy</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">• Gamified learning modules</p>
                <p className="text-sm text-gray-600">• AI-powered Hydro assistant</p>
                <p className="text-sm text-gray-600">• Community learning groups</p>
                <p className="text-sm text-gray-600">• Competition participation</p>
              </div>
              <div className="mt-4 flex items-center text-emerald-600 font-semibold">
                Start Learning <ChevronRight className="h-4 w-4 ml-1" />
              </div>
            </CardContent>
          </Card>

          {/* Industry Mode */}
          <Card className="hover:shadow-xl transition-shadow cursor-pointer border-2 hover:border-orange-300" onClick={handleIndustryModeSelect}>
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl">Industry Login</CardTitle>
              <CardDescription>Renewable energy companies and professionals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">• CSR impact tracking</p>
                <p className="text-sm text-gray-600">• Talent pipeline management</p>
                <p className="text-sm text-gray-600">• Workshop facilitation</p>
                <p className="text-sm text-gray-600">• Investment opportunities</p>
              </div>
              <div className="mt-4 flex items-center text-orange-600 font-semibold">
                Access Portal <ChevronRight className="h-4 w-4 ml-1" />
              </div>
            </CardContent>
          </Card>

          {/* College Mode */}
          <Card className="hover:shadow-xl transition-shadow cursor-pointer border-2 hover:border-purple-300" onClick={handleCollegeModeSelect}>
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-xl">College Portal</CardTitle>
              <CardDescription>Engineering colleges and universities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">• Institutional dashboard</p>
                <p className="text-sm text-gray-600">• Faculty training programs</p>
                <p className="text-sm text-gray-600">• Curriculum integration</p>
                <p className="text-sm text-gray-600">• Analytics & reporting</p>
              </div>
              <div className="mt-4 flex items-center text-purple-600 font-semibold">
                Manage Institution <ChevronRight className="h-4 w-4 ml-1" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Guest Access */}
        <div className="text-center">
          <p className="text-gray-600 mb-4">Want to explore the platform first?</p>
          <Button variant="outline" onClick={() => setLocation("/dashboard")} className="px-8">
            Continue as Guest
          </Button>
        </div>
      </div>
    </div>
  );
}`
      },
      {
        name: "client/src/pages/college-dashboard.tsx",
        description: "Comprehensive college management dashboard with 4 main tabs",
        language: "typescript",
        code: `import { useState } from "react";
import { Users, BookOpen, Award, TrendingUp, Calendar, MapPin, Building, GraduationCap, BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CollegeDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const dashboardData = {
    college: {
      id: 1,
      name: "Shree Vidya Mandir Engineering College",
      principal: "Ms. Kavita Patel",
      location: "Andhra Pradesh, India",
      students: 3000,
      faculty: 45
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
    facultyEngagement: {
      trainedFaculty: 15,
      totalFaculty: 45,
      activeFaculty: 12,
      feedbackScore: 4.3
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
              <Building className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{dashboardData.college.name}</h1>
              <p className="text-gray-600">Principal: {dashboardData.college.principal}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Location</p>
            <p className="font-semibold">{dashboardData.college.location}</p>
          </div>
        </div>
      </div>

      {/* Main Dashboard */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="enrollment">Enrollment</TabsTrigger>
            <TabsTrigger value="faculty">Faculty</TabsTrigger>
            <TabsTrigger value="programs">Programs</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Users className="h-8 w-8 text-blue-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Students</p>
                      <p className="text-2xl font-bold">{dashboardData.enrollment.enrolledStudents}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <BookOpen className="h-8 w-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                      <p className="text-2xl font-bold">{dashboardData.enrollment.completionRate}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Award className="h-8 w-8 text-purple-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Olympiad Participants</p>
                      <p className="text-2xl font-bold">{dashboardData.performance.olympiadParticipants}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <TrendingUp className="h-8 w-8 text-orange-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Industry Placements</p>
                      <p className="text-2xl font-bold">{dashboardData.performance.internshipsPlaced}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common administrative tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Bulk Student Registration
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">
                    Schedule Faculty Training
                  </Button>
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    Generate Analytics Report
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Current Programs */}
            <Card>
              <CardHeader>
                <CardTitle>Active Programs</CardTitle>
                <CardDescription>Currently running renewable energy initiatives</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Solar Energy Integration - Chemical Engineering</h3>
                    <Badge>Active</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">85 participants • Ms. Swati Panda leading</p>
                  <Progress value={68} className="w-full" />
                  <p className="text-xs text-gray-500 mt-1">68% completion rate</p>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Green Hydrogen Workshop by Tata Power</h3>
                    <Badge variant="secondary">Completed</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">50 participants • Featured in local newspaper</p>
                  <Progress value={100} className="w-full" />
                  <p className="text-xs text-gray-500 mt-1">Excellent feedback received</p>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">National Renewable Energy Olympiad</h3>
                    <Badge variant="outline">Ongoing</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">30 participants • 5 state qualifiers</p>
                  <Progress value={45} className="w-full" />
                  <p className="text-xs text-gray-500 mt-1">District round completed</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enrollment Tab - Comprehensive student registration and participation tracking */}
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

            {/* Weekly Enrollment Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Enrollment Progress</CardTitle>
                <CardDescription>Student sign-ups tracked from first week implementation</CardDescription>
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
          </TabsContent>

          {/* Faculty Tab - Training and engagement tracking */}
          <TabsContent value="faculty" className="space-y-6">
            {/* Faculty Training Metrics */}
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

            {/* Faculty Leaders */}
            <Card>
              <CardHeader>
                <CardTitle>Program Leadership</CardTitle>
                <CardDescription>Key faculty driving the renewable energy education initiative</CardDescription>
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
                      <p className="text-sm text-gray-500">Program Coordinator • 25 years NIT experience</p>
                      <div className="mt-2 flex space-x-2">
                        <Badge className="bg-purple-600">Program Lead</Badge>
                        <Badge variant="outline">Chemical Engineering</Badge>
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
                      <p className="text-sm text-gray-500">Executive Sponsor • 35 years educational experience</p>
                      <div className="mt-2 flex space-x-2">
                        <Badge className="bg-emerald-600">Executive Sponsor</Badge>
                        <Badge variant="outline">Institutional Leadership</Badge>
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
          </TabsContent>

          {/* Programs Tab - Workshop and curriculum management */}
          <TabsContent value="programs" className="space-y-6">
            {/* Workshop Portal */}
            <Card>
              <CardHeader>
                <CardTitle>Workshop Portal</CardTitle>
                <CardDescription>Search for relevant companies and schedule workshops</CardDescription>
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

                {/* Workshop Examples */}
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
                      </div>
                      
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-blue-800">Wind Turbine Maintenance</h4>
                          <Badge className="bg-blue-600">Completed</Badge>
                        </div>
                        <p className="text-sm text-blue-700">Suzlon Energy • 45 participants • Enhanced college ranking</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Upcoming Workshops</h3>
                    <div className="space-y-3">
                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-orange-800">Green Hydrogen Economics</h4>
                          <Badge className="bg-orange-600">Next Week</Badge>
                        </div>
                        <p className="text-sm text-orange-700">NTPC Ltd • 60 participants registered</p>
                      </div>
                      
                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-purple-800">Battery Storage Systems</h4>
                          <Badge className="bg-purple-600">Scheduled</Badge>
                        </div>
                        <p className="text-sm text-purple-700">Adani Green Energy • 40 participants</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* National Olympiad */}
            <Card>
              <CardHeader>
                <CardTitle>National Renewable Energy Olympiad</CardTitle>
                <CardDescription>Student participation and bulk registration portal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Olympiad Registration Portal</h3>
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
                    <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600">
                      Register Students for Next Olympiad
                    </Button>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Success Stories</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800">College Newsletter Feature</h4>
                        <p className="text-sm text-green-700">Student success stories shared with all parents</p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-semibold text-blue-800">Awards & Certificates</h4>
                        <p className="text-sm text-blue-700">Monthly recognition for consistent performers</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab - Impact metrics and India 2030 alignment */}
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

            {/* India 2030 Alignment */}
            <Card>
              <CardHeader>
                <CardTitle>India's 2030 Renewable Energy Alignment</CardTitle>
                <CardDescription>Contributing to national goal of 2+ million renewable energy jobs</CardDescription>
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
                </div>
              </CardContent>
            </Card>

            {/* College Board Presentation */}
            <Card>
              <CardHeader>
                <CardTitle>College Board Presentation Impact</CardTitle>
                <CardDescription>Ms. Kavita & Ms. Swati's program achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}`
      }
    ]
  },
  {
    category: "AI Integration",
    files: [
      {
        name: "server/openai.ts",
        description: "Hydro AI assistant with renewable energy expertise and educational content",
        language: "typescript",
        code: `import OpenAI from "openai";

interface Message {
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface UserContext {
  user?: any;
  progress?: any[];
  badges?: any[];
  dashboard?: any;
}

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function getChatbotResponse(
  message: string,
  conversationHistory: Message[] = [],
  userContext?: UserContext
): Promise<string> {
  try {
    // If OpenAI API key is not available, use fallback system
    if (!process.env.OPENAI_API_KEY) {
      return getEducationalResponse(message, userContext);
    }

    // Prepare context for OpenAI
    let contextPrompt = \`You are Hydro, an intellectually sophisticated AI assistant specializing in renewable energy education. You are designed for bright high school students who seek challenging scientific discussions and in-depth understanding.

Your expertise includes:
- Green hydrogen technology and electrolysis processes (PEM, alkaline, SOEC)
- Solar photovoltaic systems and advanced materials science
- Wind power engineering and aerodynamics
- Renewable energy economics and policy frameworks
- Climate science and environmental impact assessment
- Energy storage technologies and grid integration
- Sector coupling and power-to-X technologies

Your communication style:
- Use precise scientific terminology while ensuring clarity
- Reference real companies: thyssenkrupp Nucera, ITM Power, Siemens Energy, Airbus
- Connect theoretical concepts to cutting-edge research and industrial applications
- Ask thought-provoking questions that encourage critical thinking
- Maintain intellectual rigor while being conversationally engaging
- Explain complex concepts without oversimplification

Current context:\`;

    if (userContext?.user) {
      contextPrompt += \`\\nUser: \${userContext.user.name}, Grade: \${userContext.user.grade}, Points: \${userContext.user.points}\`;
    }

    if (userContext?.progress?.length) {
      contextPrompt += \`\\nProgress: Completed \${userContext.progress.filter(p => p.completed).length} modules\`;
    }

    const messages = [
      { role: "system", content: contextPrompt },
      ...conversationHistory.map(msg => ({
        role: msg.type === 'user' ? 'user' as const : 'assistant' as const,
        content: msg.content
      })),
      { role: "user", content: message }
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages,
      max_tokens: 500,
      temperature: 0.7,
    });

    return response.choices[0].message.content || "I apologize, but I'm having trouble formulating a response right now. Could you please rephrase your question?";
  } catch (error) {
    console.error("OpenAI API error:", error);
    return getEducationalResponse(message, userContext);
  }
}

function getEducationalResponse(message: string, userContext?: UserContext): string {
  const lowerMessage = message.toLowerCase();

  // Progress and status patterns (check these first for user-specific content)
  if (lowerMessage.includes("progress") || lowerMessage.includes("how am i doing") || lowerMessage.includes("my status") || lowerMessage.includes("how is my")) {
    if (userContext?.user) {
      return \`Based on your current profile, \${userContext.user.name}, you've accumulated \${userContext.user.points} points with a \${userContext.user.streak}-day learning streak. Your progress demonstrates strong engagement with renewable energy concepts. I'd recommend exploring our Green Hydrogen module next - it's particularly fascinating how electrolysis efficiency varies with temperature and pressure parameters. What aspect of electrochemical engineering interests you most?\`;
    }
    return "I'd be happy to discuss your learning journey! Once you're logged in, I can provide personalized insights about your progress in renewable energy modules. For now, let me ask - are you more interested in the thermodynamic principles of solar cells or the fluid dynamics of wind turbines?";
  }

  // Greeting patterns
  if (lowerMessage.match(/\\b(hi|hello|hey)\\b/) && !lowerMessage.includes("high")) {
    return "Greetings! I'm Hydro, your renewable energy specialist. I'm here to dive deep into the fascinating world of sustainable technologies. Whether you're curious about the quantum efficiency of perovskite solar cells or the electrochemical kinetics of PEM electrolyzers, I'm ready for an intellectually stimulating discussion. What renewable energy challenge shall we tackle today?";
  }

  // Solar energy topics
  if (lowerMessage.includes("solar") || lowerMessage.includes("photovoltaic") || lowerMessage.includes("pv")) {
    return "Solar technology represents one of the most rapidly advancing fields in renewable energy! The current generation of silicon heterojunction cells achieves over 26% efficiency, while emerging perovskite-silicon tandems promise to exceed 30%. Companies like SunPower and First Solar are pioneering different approaches - crystalline silicon versus thin-film CdTe. The physics involves the photovoltaic effect where photons excite electrons across the bandgap energy. What specific aspect intrigues you most - the materials science, the power electronics, or perhaps the economic dynamics of grid parity?";
  }

  // Green hydrogen topics  
  if (lowerMessage.includes("hydrogen") || lowerMessage.includes("electroly") || lowerMessage.includes("h2")) {
    return "Green hydrogen is absolutely revolutionary for deep decarbonization! The process involves water electrolysis using renewable electricity to split H2O into hydrogen and oxygen. Modern PEM electrolyzers like those from thyssenkrupp Nucera achieve 75-80% efficiency, while alkaline systems remain cost-competitive for large-scale applications. The critical engineering challenge lies in optimizing current density, operating temperature, and catalyst activity. Airbus is pioneering hydrogen aviation, while shipping companies explore ammonia as a hydrogen carrier. Which electrochemical pathway fascinates you - the proton exchange membrane mechanics or the catalyst chemistry?";
  }

  // Wind energy topics
  if (lowerMessage.includes("wind") || lowerMessage.includes("turbine")) {
    return "Wind energy engineering combines fluid dynamics, materials science, and electrical systems beautifully! Modern offshore turbines like the Vestas V236-15.0 MW reach 236-meter rotor diameters, operating in the atmospheric boundary layer where wind shear and turbulence create complex aerodynamic challenges. The Betz limit theoretically caps efficiency at 59.3%, but real turbines achieve 45-50% through advanced blade design and pitch control systems. Siemens Gamesa leads in direct-drive generators that eliminate gearboxes. Are you more interested in the aerodynamic optimization, the power conversion electronics, or the grid integration challenges?";
  }

  // General renewable energy
  if (lowerMessage.includes("renewable") || lowerMessage.includes("energy") || lowerMessage.includes("sustainability")) {
    return "Renewable energy systems represent the most crucial technological transformation of our era! We're witnessing unprecedented cost reductions - solar LCOE has dropped 90% since 2010, while wind costs fell 70%. The integration challenge involves managing intermittency through storage, demand response, and sector coupling. Countries like Denmark generate over 50% electricity from wind, demonstrating grid stability is achievable. The engineering involves power electronics, energy storage systems, and smart grid technologies. Which aspect captivates your engineering mindset - the grid balancing algorithms, the battery chemistry, or perhaps the policy frameworks driving adoption?";
  }

  // Career and learning topics
  if (lowerMessage.includes("career") || lowerMessage.includes("job") || lowerMessage.includes("future")) {
    return "The renewable energy sector offers extraordinary career opportunities! The International Renewable Energy Agency projects 42 million jobs globally by 2050. Engineering roles span from research & development at companies like ITM Power developing next-generation electrolyzers, to project development with utilities, to manufacturing optimization at Tesla's Gigafactories. The interdisciplinary nature means electrical engineers work alongside materials scientists, chemical engineers, and data scientists. India's ambitious 2030 targets create massive opportunities domestically. What engineering discipline aligns with your interests - electrochemical engineering for batteries, power systems for grid integration, or perhaps materials science for next-generation photovoltaics?";
  }

  // Default educational response
  return "That's an intriguing question! As your renewable energy specialist, I'm eager to explore this topic with the intellectual depth it deserves. The renewable energy field encompasses fascinating intersections of physics, chemistry, materials science, and engineering systems. From the quantum mechanics governing photovoltaic efficiency to the thermodynamic cycles in concentrated solar power, every aspect involves cutting-edge science. Could you be more specific about which renewable technology or scientific principle you'd like to investigate? I'm here to provide the rigorous analysis that matches your intellectual curiosity!";
}`
      }
    ]
  },
  {
    category: "Configuration Files",
    files: [
      {
        name: "package.json",
        description: "Project dependencies and scripts for full-stack TypeScript application",
        language: "json",
        code: `{
  "name": "rest-express",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "NODE_ENV=development tsx server/index.ts",
    "build": "tsc && vite build",
    "start": "NODE_ENV=production tsx server/index.ts",
    "db:push": "drizzle-kit push"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.9.1",
    "@neondatabase/serverless": "^0.9.5",
    "@radix-ui/react-accordion": "^1.2.1",
    "@radix-ui/react-alert-dialog": "^1.1.2",
    "@radix-ui/react-aspect-ratio": "^1.1.0",
    "@radix-ui/react-avatar": "^1.1.1",
    "@radix-ui/react-checkbox": "^1.1.2",
    "@radix-ui/react-collapsible": "^1.1.1",
    "@radix-ui/react-context-menu": "^2.2.2",
    "@radix-ui/react-dialog": "^1.1.2",
    "@radix-ui/react-dropdown-menu": "^2.1.2",
    "@radix-ui/react-hover-card": "^1.1.2",
    "@radix-ui/react-label": "^2.1.0",
    "@radix-ui/react-menubar": "^1.1.2",
    "@radix-ui/react-navigation-menu": "^1.2.1",
    "@radix-ui/react-popover": "^1.1.2",
    "@radix-ui/react-progress": "^1.1.0",
    "@radix-ui/react-radio-group": "^1.2.1",
    "@radix-ui/react-scroll-area": "^1.2.0",
    "@radix-ui/react-select": "^2.1.2",
    "@radix-ui/react-separator": "^1.1.0",
    "@radix-ui/react-slider": "^1.2.1",
    "@radix-ui/react-slot": "^1.1.0",
    "@radix-ui/react-switch": "^1.1.1",
    "@radix-ui/react-tabs": "^1.1.1",
    "@radix-ui/react-toast": "^1.2.2",
    "@radix-ui/react-toggle": "^1.1.0",
    "@radix-ui/react-toggle-group": "^1.1.0",
    "@radix-ui/react-tooltip": "^1.1.3",
    "@tanstack/react-query": "^5.59.16",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "cmdk": "1.0.0",
    "date-fns": "^4.1.0",
    "drizzle-orm": "^0.36.4",
    "drizzle-zod": "^0.5.1",
    "embla-carousel-react": "^8.3.0",
    "express": "^4.21.1",
    "framer-motion": "^11.11.17",
    "input-otp": "^1.4.0",
    "lucide-react": "^0.460.0",
    "next-themes": "^0.4.3",
    "openai": "^4.67.3",
    "react": "^18.3.1",
    "react-day-picker": "9.1.3",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.53.2",
    "react-icons": "^5.3.0",
    "react-resizable-panels": "^2.1.4",
    "recharts": "^2.13.3",
    "tailwind-merge": "^2.5.4",
    "tailwindcss-animate": "^1.0.7",
    "tw-animate-css": "^1.0.1",
    "vaul": "^1.0.0",
    "wouter": "^3.3.5",
    "ws": "^8.18.0",
    "zod": "^3.23.8",
    "zod-validation-error": "^3.4.0"
  },
  "devDependencies": {
    "@replit/vite-plugin-cartographer": "^2.0.1",
    "@replit/vite-plugin-runtime-error-modal": "^2.0.0",
    "@tailwindcss/typography": "^0.5.15",
    "@tailwindcss/vite": "^4.0.0-alpha.15",
    "@types/express": "^5.0.0",
    "@types/node": "^22.7.5",
    "@types/react": "^18.3.11",
    "@types/react-dom": "^18.3.1",
    "@types/ws": "^8.5.13",
    "@vitejs/plugin-react": "^4.3.3",
    "autoprefixer": "^10.4.20",
    "drizzle-kit": "^0.29.0",
    "esbuild": "0.21.5",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.14",
    "tsx": "^4.19.1",
    "typescript": "^5.6.3",
    "vite": "^5.4.8"
  }
}`
      },
      {
        name: "drizzle.config.ts",
        description: "Drizzle ORM configuration for PostgreSQL database",
        language: "typescript", 
        code: `import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});`
      },
      {
        name: "vite.config.ts",
        description: "Vite build configuration with React and path aliases",
        language: "typescript",
        code: `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorModal from "@replit/vite-plugin-runtime-error-modal";

export default defineConfig({
  plugins: [react(), runtimeErrorModal()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client/src"),
      "@shared": path.resolve(__dirname, "./shared"),
      "@assets": path.resolve(__dirname, "./attached_assets"),
    },
  },
  root: path.resolve(__dirname, "client"),
  build: {
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
  },
});`
      }
    ]
  }
];

export default function CodeRepository() {
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const [openCategories, setOpenCategories] = useState<{ [key: string]: boolean }>({
    "Database Schema": true,
    "Backend Server": true,
    "Frontend React App": true,
    "AI Integration": true,
    "Configuration Files": true
  });

  const copyToClipboard = async (code: string, fileName: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedFile(fileName);
      setTimeout(() => setCopiedFile(null), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const toggleCategory = (category: string) => {
    setOpenCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Code className="h-10 w-10 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SCIENTIA Code Repository
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Complete source code for the comprehensive gamified renewable energy learning ecosystem. 
            Built with React, TypeScript, Express, PostgreSQL, and OpenAI integration.
          </p>
        </div>

        {/* Architecture Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Code className="h-5 w-5 mr-2" />
              Project Architecture
            </CardTitle>
            <CardDescription>
              Full-stack TypeScript application with multi-mode platform architecture
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">Frontend</h3>
                <p className="text-sm text-blue-700 dark:text-blue-400">React + TypeScript + TailwindCSS + Shadcn/ui components</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <h3 className="font-semibold text-green-800 dark:text-green-300 mb-2">Backend</h3>
                <p className="text-sm text-green-700 dark:text-green-400">Express.js + Drizzle ORM + PostgreSQL + OpenAI</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <h3 className="font-semibold text-purple-800 dark:text-purple-300 mb-2">Features</h3>
                <p className="text-sm text-purple-700 dark:text-purple-400">Multi-mode access + AI chatbot + Gamification + Analytics</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Code Files by Category */}
        <div className="space-y-6">
          {codeFiles.map((category) => (
            <Card key={category.category}>
              <Collapsible
                open={openCategories[category.category]}
                onOpenChange={() => toggleCategory(category.category)}
              >
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center">
                        {openCategories[category.category] ? (
                          <ChevronDown className="h-5 w-5 mr-2" />
                        ) : (
                          <ChevronRight className="h-5 w-5 mr-2" />
                        )}
                        {category.category}
                        <Badge variant="secondary" className="ml-3">
                          {category.files.length} files
                        </Badge>
                      </CardTitle>
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                
                <CollapsibleContent>
                  <CardContent className="space-y-6">
                    {category.files.map((file) => (
                      <div key={file.name} className="border rounded-lg overflow-hidden">
                        {/* File Header */}
                        <div className="bg-gray-50 dark:bg-gray-800 px-4 py-3 border-b flex items-center justify-between">
                          <div>
                            <h3 className="font-mono text-sm font-semibold text-gray-900 dark:text-gray-100">
                              {file.name}
                            </h3>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                              {file.description}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">{file.language}</Badge>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => copyToClipboard(file.code, file.name)}
                              className="text-xs"
                            >
                              {copiedFile === file.name ? (
                                <Check className="h-4 w-4" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                        
                        {/* Code Content */}
                        <div className="relative">
                          <pre className="p-4 bg-gray-900 text-gray-100 text-sm overflow-x-auto">
                            <code className="font-mono whitespace-pre-wrap">
                              {file.code}
                            </code>
                          </pre>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))}
        </div>

        {/* Implementation Notes */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Implementation Notes</CardTitle>
            <CardDescription>Key features and technical decisions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Key Features Implemented</h3>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                  <li>✅ Multi-mode platform (Student/Industry/College)</li>
                  <li>✅ Gamified learning with points and badges</li>
                  <li>✅ AI chatbot with renewable energy expertise</li>
                  <li>✅ Workshop management and industry partnerships</li>
                  <li>✅ National Olympiad participation</li>
                  <li>✅ University partnerships (German technical universities)</li>
                  <li>✅ Investment packages for industry partners</li>
                  <li>✅ Analytics dashboard with India 2030 alignment</li>
                  <li>✅ Faculty training and curriculum integration</li>
                  <li>✅ Career counseling and mentoring services</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold mb-3">Technical Stack</h3>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                  <li><strong>Frontend:</strong> React 18, TypeScript, TailwindCSS, Shadcn/ui</li>
                  <li><strong>Backend:</strong> Express.js, Node.js, TypeScript</li>
                  <li><strong>Database:</strong> PostgreSQL with Drizzle ORM</li>
                  <li><strong>AI:</strong> OpenAI GPT-4o integration</li>
                  <li><strong>Routing:</strong> Wouter for client-side routing</li>
                  <li><strong>State Management:</strong> TanStack Query</li>
                  <li><strong>Build Tool:</strong> Vite with hot reload</li>
                  <li><strong>Styling:</strong> TailwindCSS with dark mode</li>
                  <li><strong>Deployment:</strong> Replit with automatic builds</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            SCIENTIA - Comprehensive Renewable Energy Learning Ecosystem
            <br />
            Built with modern web technologies for scalable education
          </p>
        </div>
      </div>
    </div>
  );
}