import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertUserProgressSchema, insertEventRegistrationSchema, insertEnrollmentSchema, insertLessonProgressSchema, insertQuizAttemptSchema, insertCertificateSchema } from "@shared/schema";
import { z } from "zod";
import { getChatbotResponse } from "./openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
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

      // Update last login
      await storage.updateUserLastLogin(user.id);
      
      res.json({ user: { ...user, password: undefined } });
    } catch (error) {
      res.status(500).json({ error: "Login failed" });
    }
  });

  // Logout route (stateless for now; clears client-side state)
  app.post("/api/auth/logout", async (_req, res) => {
    try {
      // If session management is added later, destroy session here
      res.json({ message: "Logged out" });
    } catch (_error) {
      res.status(500).json({ error: "Logout failed" });
    }
  });

  // User routes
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

  app.get("/api/user/:id/dashboard", async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      console.log("Fetching dashboard for user:", userId);
      const dashboard = await storage.getUserDashboard(userId);
      res.json(dashboard);
    } catch (error: any) {
      console.error("Dashboard error:", error);
      res.status(500).json({ error: "Failed to fetch dashboard data", details: error?.message || "Unknown error" });
    }
  });

  // Module routes
  app.get("/api/modules", async (req, res) => {
    try {
      const modules = await storage.getModules();
      res.json(modules);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch modules" });
    }
  });

  app.get("/api/modules/:id", async (req, res) => {
    try {
      const moduleId = parseInt(req.params.id);
      const module = await storage.getModule(moduleId);
      
      if (!module) {
        return res.status(404).json({ error: "Module not found" });
      }

      res.json(module);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch module" });
    }
  });

  // Progress routes
  app.get("/api/user/:userId/progress", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  app.post("/api/progress", async (req, res) => {
    try {
      const progressData = insertUserProgressSchema.parse(req.body);
      const progress = await storage.updateProgress(progressData);
      res.json(progress);
    } catch (error) {
      res.status(400).json({ error: "Failed to update progress", details: error });
    }
  });

  // Enrollment routes
  app.post("/api/enrollments", async (req, res) => {
    try {
      const data = insertEnrollmentSchema.parse(req.body);
      const enrollment = await storage.enrollInModule(data);
      res.json(enrollment);
    } catch (error) {
      res.status(400).json({ error: "Failed to enroll", details: error });
    }
  });

  app.get("/api/user/:userId/enrollments", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const enrolls = await storage.getEnrollments(userId);
      res.json(enrolls);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch enrollments" });
    }
  });

  // Lesson progress routes
  app.post("/api/lesson-progress", async (req, res) => {
    try {
      const data = insertLessonProgressSchema.parse(req.body);
      const lp = await storage.upsertLessonProgress(data);
      res.json(lp);
    } catch (error) {
      res.status(400).json({ error: "Failed to update lesson progress", details: error });
    }
  });

  // Quiz attempt routes
  app.post("/api/quiz-attempts", async (req, res) => {
    try {
      const data = insertQuizAttemptSchema.parse(req.body);
      const attempt = await storage.recordQuizAttempt(data);
      res.json(attempt);
    } catch (error) {
      res.status(400).json({ error: "Failed to record quiz attempt", details: error });
    }
  });

  // Certificates
  app.post("/api/certificates", async (req, res) => {
    try {
      const data = insertCertificateSchema.parse(req.body);
      const cert = await storage.issueCertificate(data);
      res.json(cert);
    } catch (error) {
      res.status(400).json({ error: "Failed to issue certificate", details: error });
    }
  });

  // Badge routes
  app.get("/api/user/:userId/badges", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const badges = await storage.getUserBadges(userId);
      res.json(badges);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch badges" });
    }
  });

  // Challenge routes
  app.get("/api/challenges/daily", async (req, res) => {
    try {
      const challenge = await storage.getDailyChallenge();
      res.json(challenge);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch daily challenge" });
    }
  });

  app.post("/api/challenges/:challengeId/complete", async (req, res) => {
    try {
      const challengeId = parseInt(req.params.challengeId);
      const { userId, score } = req.body;
      
      const result = await storage.completeChallenge(userId, challengeId, score);
      res.json(result);
    } catch (error) {
      res.status(400).json({ error: "Failed to complete challenge", details: error });
    }
  });

  // Leaderboard routes
  app.get("/api/leaderboard", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const leaderboard = await storage.getLeaderboard(limit);
      res.json(leaderboard);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch leaderboard" });
    }
  });

  // Event routes
  app.get("/api/events", async (req, res) => {
    try {
      const events = await storage.getUpcomingEvents();
      res.json(events);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  app.post("/api/events/:eventId/register", async (req, res) => {
    try {
      const eventId = parseInt(req.params.eventId);
      const { userId } = req.body;
      
      const registration = await storage.registerForEvent(userId, eventId);
      res.json(registration);
    } catch (error) {
      res.status(400).json({ error: "Failed to register for event", details: error });
    }
  });

  // Module lesson routes
  app.get("/api/modules/:moduleId/lessons", async (req, res) => {
    try {
      const moduleId = parseInt(req.params.moduleId);
      const lessons = await storage.getModuleLessons(moduleId);
      res.json(lessons);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lessons" });
    }
  });

  // Individual lesson route
  app.get("/api/lessons/:lessonId", async (req, res) => {
    try {
      const lessonId = parseInt(req.params.lessonId);
      const lesson = await storage.getLesson(lessonId);
      
      if (!lesson) {
        return res.status(404).json({ error: "Lesson not found" });
      }

      res.json(lesson);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lesson" });
    }
  });

  // Get lesson progress for a user in a module
  app.get("/api/user/:userId/module/:moduleId/lesson-progress", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const moduleId = parseInt(req.params.moduleId);
      const progress = await storage.getUserLessonProgressInModule(userId, moduleId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lesson progress" });
    }
  });

  // Get progress for all modules for a user
  app.get("/api/user/:userId/modules-progress", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const progress = await storage.getUserModulesProgress(userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch modules progress" });
    }
  });

  app.get("/api/lessons/:lessonId/questions", async (req, res) => {
    try {
      const lessonId = parseInt(req.params.lessonId);
      const questions = await storage.getLessonQuestions(lessonId);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch questions" });
    }
  });

  // Chatbot endpoint
  app.post("/api/chatbot", async (req, res) => {
    try {
      const { message, conversationHistory, userId } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ message: "Message is required" });
      }

      // Get user context for personalization
      let userContext: any = undefined;
      if (userId) {
        try {
          const user = await storage.getUser(userId);
          const userProgress = await storage.getUserProgress(userId);
          const userBadges = await storage.getUserBadges(userId);
          const dashboardData = await storage.getUserDashboard(userId);
          
          userContext = {
            user,
            progress: userProgress,
            badges: userBadges,
            dashboard: dashboardData
          };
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
}
