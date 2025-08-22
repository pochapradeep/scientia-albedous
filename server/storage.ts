import { users, modules, userProgress, badges, userBadges, challenges, userChallenges, events, eventRegistrations, lessons, questions, enrollments, lessonProgress, quizAttempts, certificates, type User, type InsertUser, type Module, type InsertModule, type UserProgress, type InsertUserProgress, type Badge, type UserBadge, type Challenge, type UserChallenge, type Event, type EventRegistration, type Lesson, type Question, type Enrollment, type InsertEnrollment, type LessonProgress, type InsertLessonProgress, type QuizAttempt, type InsertQuizAttempt, type Certificate, type InsertCertificate } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql, inArray } from "drizzle-orm";
import { DashboardData, LeaderboardEntry, ModuleWithProgress, Achievement, UpcomingEvent } from "@/lib/types";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(insertUser: InsertUser): Promise<User>;
  updateUserLastLogin(userId: number): Promise<void>;
  getUserDashboard(userId: number): Promise<DashboardData>;
  getModules(): Promise<ModuleWithProgress[]>;
  getModule(id: number): Promise<Module | undefined>;
  getModuleLessons(moduleId: number): Promise<Lesson[]>;
  getLesson(lessonId: number): Promise<Lesson | undefined>;
  getLessonQuestions(lessonId: number): Promise<Question[]>;
  getUserProgress(userId: number): Promise<UserProgress[]>;
  updateProgress(progressData: InsertUserProgress): Promise<UserProgress>;
  enrollInModule(data: InsertEnrollment): Promise<Enrollment>;
  getEnrollments(userId: number): Promise<Enrollment[]>;
  upsertLessonProgress(data: InsertLessonProgress): Promise<LessonProgress>;
  recordQuizAttempt(data: InsertQuizAttempt): Promise<QuizAttempt>;
  issueCertificate(data: InsertCertificate): Promise<Certificate>;
  getUserBadges(userId: number): Promise<Achievement[]>;
  getDailyChallenge(): Promise<Challenge | undefined>;
  completeChallenge(userId: number, challengeId: number, score?: number): Promise<UserChallenge>;
  getLeaderboard(limit: number): Promise<LeaderboardEntry[]>;
  getUpcomingEvents(): Promise<UpcomingEvent[]>;
  registerForEvent(userId: number, eventId: number): Promise<EventRegistration>;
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
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUserLastLogin(userId: number): Promise<void> {
    await db
      .update(users)
      .set({ lastLoginDate: new Date() })
      .where(eq(users.id, userId));
  }

  async getUserDashboard(userId: number): Promise<DashboardData> {
    const user = await this.getUser(userId);
    if (!user) throw new Error("User not found");

    // Get user's modules progress to find the current module
    const modulesProgress = await this.getUserModulesProgress(userId);
    
    // Find the most recently accessed module based on lesson progress
    const recentLessonProgress = await db
      .select()
      .from(lessonProgress)
      .where(eq(lessonProgress.userId, userId))
      .orderBy(desc(lessonProgress.lastAccessedAt))
      .limit(1);
    
    let currentModuleProgress;
    if (recentLessonProgress.length > 0) {
      // Get the module ID from the most recent lesson
      const recentLesson = recentLessonProgress[0];
      const lesson = await db
        .select()
        .from(lessons)
        .where(eq(lessons.id, recentLesson.lessonId))
        .limit(1);
      
      if (lesson.length > 0) {
        const moduleId = lesson[0].moduleId;
        currentModuleProgress = modulesProgress.find(mp => mp.moduleId === moduleId);
      }
    }
    
    // Fallback: if no recent activity, show the module with highest progress
    if (!currentModuleProgress && modulesProgress.length > 0) {
      currentModuleProgress = modulesProgress.sort((a, b) => b.completionPercentage - a.completionPercentage)[0];
    }

    let currentModule = undefined;
    if (currentModuleProgress) {
      // Get the full module details
      const moduleData = await db
        .select()
        .from(modules)
        .where(eq(modules.id, currentModuleProgress.moduleId))
        .limit(1);
      
      if (moduleData.length > 0) {
        currentModule = {
          id: moduleData[0].id,
          title: moduleData[0].title,
          progress: currentModuleProgress.completionPercentage
        };
      }
    }

    // Get daily challenge
    const dailyChallengeData = await db
      .select()
      .from(challenges)
      .where(eq(challenges.isDaily, true))
      .orderBy(desc(challenges.activeDate))
      .limit(1);

    let dailyChallenge = undefined;
    if (dailyChallengeData.length > 0) {
      const challenge = dailyChallengeData[0];
      dailyChallenge = {
        id: challenge.id,
        title: challenge.title,
        description: challenge.description,
        points: challenge.points,
        estimatedTime: 5 // Default 5 minutes
      };
    }

    return {
      user: {
        id: user.id,
        name: user.name,
        points: user.points,
        streak: user.streak,
        profileImage: user.profileImage || undefined
      },
      weeklyGoal: {
        current: 4,
        target: 7,
        percentage: 57
      },
      nextBadge: {
        name: "Hydrogen Hero",
        progress: 80,
        modulesLeft: 1
      },
      currentModule,
      dailyChallenge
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

  async getModule(id: number): Promise<Module | undefined> {
    const [module] = await db.select().from(modules).where(eq(modules.id, id));
    return module || undefined;
  }

  async getUserProgress(userId: number): Promise<UserProgress[]> {
    return await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.userId, userId));
  }

  async updateProgress(progressData: InsertUserProgress): Promise<UserProgress> {
    const [progress] = await db
      .insert(userProgress)
      .values(progressData)
      .returning();
    return progress;
  }

  async enrollInModule(data: InsertEnrollment): Promise<Enrollment> {
    const [enrollment] = await db
      .insert(enrollments)
      .values(data)
      .returning();
    return enrollment;
  }

  async getEnrollments(userId: number): Promise<Enrollment[]> {
    return await db.select().from(enrollments).where(eq(enrollments.userId, userId));
  }

  async upsertLessonProgress(data: InsertLessonProgress): Promise<LessonProgress> {
    // Simple strategy: insert a new row; in a production system, use ON CONFLICT for upsert
    const [lp] = await db
      .insert(lessonProgress)
      .values(data)
      .returning();
    return lp;
  }

  async recordQuizAttempt(data: InsertQuizAttempt): Promise<QuizAttempt> {
    const [qa] = await db
      .insert(quizAttempts)
      .values(data)
      .returning();
    return qa;
  }

  async issueCertificate(data: InsertCertificate): Promise<Certificate> {
    const [cert] = await db
      .insert(certificates)
      .values(data)
      .returning();
    return cert;
  }

  async getUserBadges(userId: number): Promise<Achievement[]> {
    const userBadgeData = await db
      .select()
      .from(userBadges)
      .innerJoin(badges, eq(userBadges.badgeId, badges.id))
      .where(eq(userBadges.userId, userId));

    return userBadgeData.map(item => ({
      id: item.badges.id,
      name: item.badges.name,
      description: item.badges.description,
      icon: item.badges.icon,
      color: item.badges.color,
      earned: true
    }));
  }

  async getDailyChallenge(): Promise<Challenge | undefined> {
    const [challenge] = await db
      .select()
      .from(challenges)
      .where(eq(challenges.isDaily, true))
      .orderBy(desc(challenges.activeDate))
      .limit(1);
    return challenge || undefined;
  }

  async completeChallenge(userId: number, challengeId: number, score?: number): Promise<UserChallenge> {
    const [userChallenge] = await db
      .insert(userChallenges)
      .values({
        userId,
        challengeId,
        completed: true,
        score,
        completedAt: new Date()
      })
      .returning();
    return userChallenge;
  }

  async getLeaderboard(limit: number): Promise<LeaderboardEntry[]> {
    const leaderboardData = await db
      .select()
      .from(users)
      .orderBy(desc(users.points))
      .limit(limit);

    return leaderboardData.map((user, index) => ({
      rank: index + 1,
      user: {
        id: user.id,
        name: user.name,
        grade: user.grade,
        profileImage: user.profileImage || undefined
      },
      points: user.points,
      isCurrentUser: user.id === 2 // Mock current user
    }));
  }

  async getUpcomingEvents(): Promise<UpcomingEvent[]> {
    const eventsData = await db
      .select()
      .from(events)
      .where(eq(events.status, "upcoming"));

    return eventsData.map(event => ({
      id: event.id,
      title: event.title,
      description: event.description,
      type: event.type,
      startDate: event.startDate.toISOString(),
      endDate: event.endDate.toISOString(),
      registrationEndDate: event.registrationEndDate?.toISOString(),
      maxParticipants: event.maxParticipants || undefined,
      currentParticipants: event.currentParticipants,
      location: event.location || undefined,
      isOnline: event.isOnline,
      requirements: event.requirements || undefined,
      prizes: event.prizes || undefined,
      status: event.status,
      isRegistered: false
    }));
  }

  async registerForEvent(userId: number, eventId: number): Promise<EventRegistration> {
    const [registration] = await db
      .insert(eventRegistrations)
      .values({
        userId,
        eventId,
        status: "registered"
      })
      .returning();
    return registration;
  }

  async getModuleLessons(moduleId: number): Promise<Lesson[]> {
    return await db
      .select()
      .from(lessons)
      .where(eq(lessons.moduleId, moduleId))
      .orderBy(lessons.order);
  }

  async getLesson(lessonId: number): Promise<Lesson | undefined> {
    const [lesson] = await db.select().from(lessons).where(eq(lessons.id, lessonId));
    return lesson || undefined;
  }

  async getUserLessonProgressInModule(userId: number, moduleId: number): Promise<{
    totalLessons: number;
    completedLessons: number;
    completionPercentage: number;
    timeSpent: number;
    lessons: Array<{
      lessonId: number;
      completed: boolean;
      timeSpent: number;
      score: number;
    }>;
  }> {
    // Get all lessons for the module
    const moduleLessons = await db
      .select()
      .from(lessons)
      .where(eq(lessons.moduleId, moduleId))
      .orderBy(lessons.order);

    // Get progress for all lessons
    const userLessonProgress = await db
      .select()
      .from(lessonProgress)
      .where(
        and(
          eq(lessonProgress.userId, userId),
          inArray(lessonProgress.lessonId, moduleLessons.map(l => l.id))
        )
      );

    // Create a map of lesson progress
    const progressMap = new Map(
      userLessonProgress.map((p: any) => [p.lessonId, p])
    );

    // Calculate completion stats
    let completedLessons = 0;
    let totalTimeSpent = 0;

    const lessonsWithProgress = moduleLessons.map(lesson => {
      const progress = progressMap.get(lesson.id);
      const completed = progress?.completed || false;
      const timeSpent = progress?.timeSpent || 0;
      const score = progress?.score || 0;

      if (completed) {
        completedLessons++;
        totalTimeSpent += timeSpent;
      }

      return {
        lessonId: lesson.id,
        completed,
        timeSpent,
        score
      };
    });

    const completionPercentage = moduleLessons.length > 0 
      ? Math.round((completedLessons / moduleLessons.length) * 100)
      : 0;

    return {
      totalLessons: moduleLessons.length,
      completedLessons,
      completionPercentage,
      timeSpent: totalTimeSpent,
      lessons: lessonsWithProgress
    };
  }

  async getUserModulesProgress(userId: number): Promise<Array<{
    moduleId: number;
    completionPercentage: number;
    completed: boolean;
    totalLessons: number;
    completedLessons: number;
  }>> {
    // Get all modules
    const allModules = await db.select().from(modules).orderBy(modules.id);
    
    // Get progress for all modules
    const progressPromises = allModules.map(async (module) => {
      const progress = await this.getUserLessonProgressInModule(userId, module.id);
      return {
        moduleId: module.id,
        completionPercentage: progress.completionPercentage,
        completed: progress.completionPercentage === 100,
        totalLessons: progress.totalLessons,
        completedLessons: progress.completedLessons
      };
    });

    return Promise.all(progressPromises);
  }

  async getLessonQuestions(lessonId: number): Promise<Question[]> {
    return await db
      .select()
      .from(questions)
      .where(eq(questions.lessonId, lessonId))
      .orderBy(questions.order);
  }
}

export const storage = new DatabaseStorage();