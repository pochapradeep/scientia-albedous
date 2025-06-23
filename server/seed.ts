import { db } from "./db";
import { users, modules, userProgress, badges, userBadges, challenges, events } from "@shared/schema";

export async function seedDatabase() {
  try {
    // Check if data already exists
    const existingUsers = await db.select().from(users).limit(1);
    if (existingUsers.length > 0) {
      console.log("Database already seeded");
      return;
    }

    // Create sample user (Priya)
    const [user] = await db.insert(users).values({
      username: "priya_student",
      password: "password123",
      email: "priya@example.com",
      name: "Priya Sharma",
      grade: "Grade 10-B",
      school: "CBSE School Gujarat",
      language: "en",
      points: 1250,
      streak: 7,
      profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=40&h=40&fit=crop&crop=face"
    }).returning();

    // Create learning modules
    const moduleData = [
      {
        title: "Solar Power Basics",
        description: "Learn how solar panels convert sunlight into electricity and their applications.",
        category: "Solar Energy",
        difficulty: "Beginner",
        estimatedTime: 45,
        points: 200,
        imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=200&fit=crop",
        isLocked: false
      },
      {
        title: "Wind Power Systems",
        description: "Understand wind turbine technology and offshore wind farms.",
        category: "Wind Energy", 
        difficulty: "Intermediate",
        estimatedTime: 35,
        points: 150,
        imageUrl: "https://images.unsplash.com/photo-1548337138-e87d889cc369?w=400&h=200&fit=crop",
        isLocked: false
      },
      {
        title: "Green Hydrogen Tech",
        description: "Advanced course on hydrogen production and supply chains.",
        category: "Hydrogen",
        difficulty: "Advanced",
        estimatedTime: 60,
        points: 300,
        imageUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=200&fit=crop",
        isLocked: true
      }
    ];

    const insertedModules = await db.insert(modules).values(moduleData).returning();

    // Create user progress
    await db.insert(userProgress).values([
      {
        userId: user.id,
        moduleId: insertedModules[0].id,
        progress: 100,
        completed: true,
        score: 95,
        timeSpent: 45,
        completedAt: new Date()
      },
      {
        userId: user.id,
        moduleId: insertedModules[1].id,
        progress: 65,
        completed: false,
        timeSpent: 23
      }
    ]);

    // Create badges
    const badgeData = [
      {
        name: "Eco Explorer",
        description: "First module completed",
        icon: "flame",
        color: "from-warning to-orange-500",
        requirement: "complete_module:1",
        points: 50
      },
      {
        name: "Solar Specialist", 
        description: "Solar module mastery",
        icon: "zap",
        color: "from-primary to-green-600",
        requirement: "complete_module:solar",
        points: 100
      }
    ];

    const insertedBadges = await db.insert(badges).values(badgeData).returning();

    // Award badges to user
    await db.insert(userBadges).values([
      {
        userId: user.id,
        badgeId: insertedBadges[0].id
      },
      {
        userId: user.id,
        badgeId: insertedBadges[1].id
      }
    ]);

    // Create daily challenge
    await db.insert(challenges).values({
      title: "Solar Panel Efficiency Quiz",
      description: "Test your knowledge about factors affecting solar panel performance.",
      type: "quiz",
      difficulty: "Intermediate",
      points: 100,
      isDaily: true,
      activeDate: new Date()
    });

    // Create events
    await db.insert(events).values([
      {
        title: "National Renewable Energy Olympiad",
        description: "Compete with students nationwide in renewable energy knowledge and win scholarships.",
        type: "olympiad",
        startDate: new Date("2024-02-15"),
        endDate: new Date("2024-03-15"),
        registrationEndDate: new Date("2024-01-31"),
        maxParticipants: 5000,
        currentParticipants: 2150,
        isOnline: true,
        prizes: "Scholarships up to ₹1L",
        status: "upcoming"
      },
      {
        title: "Green Hydrogen Summer Lab",
        description: "Hands-on workshop on hydrogen production at IIT Gandhinagar.",
        type: "workshop",
        startDate: new Date("2024-05-15"),
        endDate: new Date("2024-05-25"),
        registrationEndDate: new Date("2024-04-30"),
        maxParticipants: 100,
        currentParticipants: 45,
        location: "IIT Gandhinagar",
        isOnline: false,
        status: "upcoming"
      }
    ]);

    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}