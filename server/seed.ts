import { db } from "./db";
import { users, modules, userProgress, badges, userBadges, challenges, events, lessons, questions, enrollments, certificates, lessonProgress } from "@shared/schema";

export async function seedDatabase() {
  try {
    // Check if data already exists
    const existingUsers = await db.select().from(users).limit(1);
    if (existingUsers.length > 0) {
      console.log("Database already seeded");
      return;
    }

    // Create sample users for testing
    const sampleUsers = await db.insert(users).values([
      {
        username: "priya_student",
        password: "password123",
        email: "priya@example.com",
        name: "Priya Sharma",
        grade: "Grade 10-B",
        school: "DPS Vizag",
        language: "en",
        points: 1250,
        streak: 7,
        profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=40&h=40&fit=crop&crop=face"
      },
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
    
    const [user] = sampleUsers;

    // Create learning modules with enhanced content
    const moduleData = [
      {
        title: "Solar Power Basics",
        description: "Learn how solar panels convert sunlight into electricity and their applications.",
        category: "Solar Energy",
        difficulty: "Beginner",
        estimatedTime: 45,
        points: 200,
        imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=200&fit=crop",
        isLocked: false,
        learningObjectives: [
          "Understand photovoltaic effect and solar cell operation",
          "Analyze solar panel efficiency factors",
          "Evaluate real-world solar installations",
          "Calculate solar energy output for given conditions"
        ],
        realWorldApplications: [
          "Rooftop solar installations in Indian homes",
          "Solar farms in Rajasthan and Gujarat",
          "Solar-powered irrigation systems for farmers",
          "Off-grid solar solutions for rural electrification"
        ]
      },
      {
        title: "Wind Power Systems",
        description: "Understand wind turbine technology and offshore wind farms.",
        category: "Wind Energy", 
        difficulty: "Intermediate",
        estimatedTime: 35,
        points: 150,
        imageUrl: "https://images.unsplash.com/photo-1548337138-e87d889cc369?w=400&h=200&fit=crop",
        isLocked: false,
        learningObjectives: [
          "Analyze wind turbine design and components",
          "Understand wind resource assessment",
          "Evaluate offshore vs onshore wind projects",
          "Calculate wind energy potential"
        ],
        realWorldApplications: [
          "Offshore wind farms in Tamil Nadu",
          "Wind corridors in Karnataka and Maharashtra",
          "Small-scale wind turbines for rural areas",
          "Wind-solar hybrid projects"
        ]
      },
      {
        title: "Green Hydrogen Tech",
        description: "Advanced course on hydrogen production and supply chains.",
        category: "Hydrogen",
        difficulty: "Advanced",
        estimatedTime: 60,
        points: 300,
        imageUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=200&fit=crop",
        isLocked: true,
        learningObjectives: [
          "Understand electrolysis and hydrogen production methods",
          "Analyze hydrogen storage and transportation challenges",
          "Evaluate green hydrogen applications in industry",
          "Assess India's National Green Hydrogen Mission"
        ],
        realWorldApplications: [
          "Green hydrogen plants in Rajasthan",
          "Hydrogen fuel cells for transportation",
          "Industrial hydrogen for steel production",
          "Hydrogen export opportunities from India"
        ]
      },
      {
        title: "Electrolyser Technology",
        description: "Deep dive into electrolyser design, operation, and manufacturing for green hydrogen production.",
        category: "Electrolysers",
        difficulty: "Advanced",
        estimatedTime: 75,
        points: 350,
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop",
        isLocked: false,
        learningObjectives: [
          "Master electrolyser fundamentals and thermodynamics",
          "Compare Alkali vs PEM electrolyser technologies",
          "Analyze industrial-scale electrolyser manufacturing",
          "Evaluate electrolyser efficiency and performance metrics",
          "Design electrolyser systems for specific applications"
        ],
        realWorldApplications: [
          "Siemens Silyzer PEM electrolysers in Germany",
          "thyssenkrupp Nucera's alkaline electrolysers for NEOM project",
          "Industrial electrolyser plants by Nel Hydrogen",
          "Green hydrogen production facilities in Gujarat and Rajasthan",
          "Offshore wind-to-hydrogen projects"
        ]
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

    // Enroll user to first two modules
    await db.insert(enrollments).values([
      { userId: user.id, moduleId: insertedModules[0].id, status: "enrolled" },
      { userId: user.id, moduleId: insertedModules[1].id, status: "enrolled" }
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

    // Create detailed lessons with case studies and experiments
    const solarLessons = [
      {
        moduleId: insertedModules[0].id,
        title: "Photovoltaic Effect Fundamentals",
        type: "theory",
        content: {
          sections: [
            {
              title: "How Solar Cells Work",
              content: "Solar cells convert sunlight directly into electricity through the photovoltaic effect...",
              diagrams: ["https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop"]
            }
          ]
        },
        order: 1,
        estimatedTime: 10
      },
      {
        moduleId: insertedModules[0].id,
        title: "Case Study: Gujarat Solar Park",
        type: "case_study",
        content: {
          scenario: "Analyze the world's largest solar park in Kamuthi, Tamil Nadu",
          background: "The Kamuthi Solar Power Project spans 2,500 acres and generates 648 MW of clean energy",
          data: {
            capacity: "648 MW",
            area: "2,500 acres",
            panels: "2.5 million",
            investment: "₹4,550 crore",
            households_powered: "150,000"
          },
          challenges: [
            "Land acquisition and environmental impact",
            "Grid integration and transmission",
            "Dust accumulation on panels",
            "Water scarcity for cleaning panels"
          ]
        },
        order: 2,
        estimatedTime: 15
      },
      {
        moduleId: insertedModules[0].id,
        title: "Solar Panel Efficiency Experiment",
        type: "experiment",
        content: {
          objective: "Measure how different factors affect solar panel efficiency",
          materials: [
            "Small solar panel (5V, 100mA)",
            "Multimeter",
            "Different colored filters",
            "Protractor for angle measurement",
            "Light source (LED lamp)"
          ],
          procedure: [
            "Set up solar panel at 90° to light source",
            "Measure voltage and current output",
            "Test different angles (30°, 45°, 60°, 90°)",
            "Test with colored filters (red, blue, green)",
            "Test with partial shading",
            "Record all measurements"
          ],
          expectedResults: "Maximum efficiency at 90° angle, reduced output with colored filters and shading"
        },
        order: 3,
        estimatedTime: 20
      }
    ];

    const windLessons = [
      {
        moduleId: insertedModules[1].id,
        title: "Wind Turbine Components Analysis",
        type: "diagram",
        content: {
          mainDiagram: "https://images.unsplash.com/photo-1548337138-e87d889cc369?w=600&h=400&fit=crop",
          components: [
            { name: "Rotor Blades", function: "Capture wind energy and convert to rotational motion" },
            { name: "Nacelle", function: "Houses generator, gearbox, and control systems" },
            { name: "Tower", function: "Supports turbine at optimal height for wind capture" },
            { name: "Foundation", function: "Anchors turbine securely to ground or seabed" }
          ],
          interactiveElements: [
            "Click on each component to learn more",
            "Rotate 3D model to see all angles",
            "View cutaway diagram of nacelle internals"
          ]
        },
        order: 1,
        estimatedTime: 12
      },
      {
        moduleId: insertedModules[1].id,
        title: "Case Study: Offshore Wind Challenges",
        type: "case_study",
        content: {
          scenario: "Planning an offshore wind farm off the coast of Gujarat",
          background: "India aims to achieve 30 GW of offshore wind capacity by 2030",
          data: {
            target_capacity: "30 GW",
            coastline_length: "7,516 km",
            wind_speed_average: "7-9 m/s",
            water_depth: "20-50 meters"
          },
          challenges: [
            "Monsoon weather patterns affecting construction",
            "Corrosion from saltwater environment",
            "Transportation of massive components",
            "Grid connection across water",
            "Impact on fishing communities",
            "Environmental concerns for marine life"
          ],
          solutions: [
            "Weather-resistant materials and coatings",
            "Floating turbine technology for deep water",
            "Submarine cables for grid connection",
            "Community engagement and compensation programs"
          ]
        },
        order: 2,
        estimatedTime: 18
      }
    ];

    const hydrogenLessons = [
      {
        moduleId: insertedModules[2].id,
        title: "Electrolysis Process Simulation",
        type: "simulation",
        content: {
          simulationType: "Interactive electrolysis chamber",
          parameters: [
            { name: "Voltage", range: "1.2V - 3.0V", effect: "Higher voltage increases hydrogen production rate" },
            { name: "Temperature", range: "25°C - 80°C", effect: "Higher temperature improves efficiency" },
            { name: "Electrolyte concentration", range: "10% - 30% KOH", effect: "Optimal concentration maximizes conductivity" }
          ],
          reactions: {
            cathode: "2H₂O + 2e⁻ → H₂ + 2OH⁻",
            anode: "2OH⁻ → H₂O + ½O₂ + 2e⁻",
            overall: "H₂O → H₂ + ½O₂"
          },
          realTimeData: "Watch hydrogen and oxygen production rates change with different parameters"
        },
        order: 1,
        estimatedTime: 25
      },
      {
        moduleId: insertedModules[2].id,
        title: "Case Study: Green Steel Production",
        type: "case_study",
        content: {
          scenario: "JSW Steel's pilot project for hydrogen-based steel production",
          background: "Steel industry accounts for 7% of global CO₂ emissions. Green hydrogen can replace coal in steel production.",
          data: {
            current_coal_consumption: "770 kg per tonne of steel",
            hydrogen_requirement: "50-60 kg per tonne of steel",
            co2_reduction: "95% compared to coal-based production",
            cost_premium: "20-30% initially"
          },
          process_comparison: {
            traditional: "Iron ore + Coal → Steel + CO₂",
            green: "Iron ore + Green Hydrogen → Steel + H₂O"
          },
          challenges: [
            "High initial capital investment",
            "Need for consistent hydrogen supply",
            "Technology scaling from pilot to commercial",
            "Competition with imported steel"
          ],
          benefits: [
            "Significant carbon footprint reduction",
            "Compliance with future carbon regulations",
            "Premium pricing for green steel",
            "Technology leadership in sustainable manufacturing"
          ]
        },
        order: 2,
        estimatedTime: 20
      }
    ];

    const electrolyserLessons = [
      {
        moduleId: insertedModules[3].id,
        title: "Electrolyser Fundamentals & Thermodynamics",
        type: "theory",
        content: {
          sections: [
            {
              title: "Electrochemical Principles",
              content: "Electrolysis uses electrical energy to drive non-spontaneous chemical reactions. The process splits water (H₂O) into hydrogen (H₂) and oxygen (O₂) through electrochemical decomposition.",
              equations: [
                "Cathode: 2H₂O + 2e⁻ → H₂ + 2OH⁻ (Alkaline)",
                "Anode: 2OH⁻ → H₂O + ½O₂ + 2e⁻ (Alkaline)",
                "Overall: H₂O → H₂ + ½O₂"
              ],
              diagrams: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"]
            },
            {
              title: "Thermodynamic Requirements",
              content: "Theoretical minimum energy: 1.23 V per cell. Practical systems require 1.8-2.2 V due to overpotentials and resistances.",
              keyMetrics: {
                "Theoretical voltage": "1.23 V",
                "Practical voltage": "1.8-2.2 V",
                "Energy consumption": "50-55 kWh/kg H₂ (best systems)",
                "Operating temperature": "60-80°C (PEM), 70-90°C (Alkaline)"
              }
            }
          ]
        },
        order: 1,
        estimatedTime: 20
      },
      {
        moduleId: insertedModules[3].id,
        title: "Alkaline vs PEM Electrolyser Comparison",
        type: "diagram",
        content: {
          mainDiagram: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop",
          comparisonMatrix: {
            "Technology": {
              "Alkaline": "KOH electrolyte, porous separator",
              "PEM": "Solid polymer membrane, pure water"
            },
            "Efficiency": {
              "Alkaline": "60-70% (HHV)",
              "PEM": "65-75% (HHV)"
            },
            "Current Density": {
              "Alkaline": "200-400 mA/cm²",
              "PEM": "1000-2000 mA/cm²"
            },
            "Response Time": {
              "Alkaline": "Minutes to hours",
              "PEM": "Seconds to minutes"
            },
            "Operating Pressure": {
              "Alkaline": "1-30 bar",
              "PEM": "1-80 bar"
            },
            "Capital Cost": {
              "Alkaline": "Lower (€800-1500/kW)",
              "PEM": "Higher (€1400-2800/kW)"
            },
            "Maturity": {
              "Alkaline": "Mature, >100 years",
              "PEM": "Developing, ~30 years"
            }
          },
          detailedComponents: {
            "Alkaline Electrolyser": [
              { name: "Cathode", material: "Nickel-based", function: "Hydrogen evolution reaction" },
              { name: "Anode", material: "Nickel-cobalt oxide", function: "Oxygen evolution reaction" },
              { name: "Separator", material: "Zirfon/Asbestos-free", function: "Ion transport, gas separation" },
              { name: "Electrolyte", material: "20-30% KOH solution", function: "Ion conduction" }
            ],
            "PEM Electrolyser": [
              { name: "Cathode", material: "Platinum on carbon", function: "Hydrogen evolution reaction" },
              { name: "Anode", material: "Iridium oxide", function: "Oxygen evolution reaction" },
              { name: "Membrane", material: "Nafion (PFSA)", function: "Proton conduction, gas separation" },
              { name: "Electrolyte", material: "Pure water", function: "Proton source" }
            ]
          }
        },
        order: 2,
        estimatedTime: 25
      },
      {
        moduleId: insertedModules[3].id,
        title: "Case Study: Siemens Silyzer Technology",
        type: "case_study",
        content: {
          scenario: "Analyze Siemens' PEM electrolyser technology and its deployment in industrial projects",
          background: "Siemens Energy's Silyzer series represents advanced PEM technology with high efficiency and rapid response capabilities for renewable energy integration.",
          companyProfile: {
            name: "Siemens Energy",
            technology: "PEM Electrolysis",
            product_line: "Silyzer 200, Silyzer 300",
            market_position: "Leading PEM technology provider"
          },
          projectData: {
            "Silyzer 300": {
              capacity: "Up to 17.5 MW per module",
              efficiency: "75% (HHV)",
              current_density: "2000 mA/cm²",
              operating_pressure: "Up to 35 bar",
              response_time: "<1 second",
              hydrogen_purity: "99.999%"
            },
            "Reference Projects": {
              "Fukushima Project (Japan)": {
                capacity: "10 MW",
                application: "Renewable energy storage",
                hydrogen_production: "200 Nm³/h"
              },
              "H2Future (Austria)": {
                capacity: "6 MW",
                application: "Industrial hydrogen for steel",
                partner: "voestalpine"
              }
            }
          },
          advantages: [
            "Excellent part-load efficiency",
            "Fast response to renewable energy fluctuations",
            "High hydrogen purity without purification",
            "Compact design with high power density",
            "Proven reliability in industrial applications"
          ],
          challenges: [
            "High capital costs due to precious metal catalysts",
            "Limited stack lifetime (60,000-80,000 hours)",
            "Membrane degradation over time",
            "Complex balance of plant requirements"
          ],
          technicalInnovations: [
            "Advanced membrane electrode assembly (MEA)",
            "Optimized bipolar plate design",
            "Integrated power electronics",
            "Smart control systems for grid integration"
          ]
        },
        order: 3,
        estimatedTime: 20
      },
      {
        moduleId: insertedModules[3].id,
        title: "Case Study: thyssenkrupp Nucera Alkaline Technology",
        type: "case_study",
        content: {
          scenario: "Examine thyssenkrupp Nucera's industrial-scale alkaline electrolyser technology and major projects",
          background: "thyssenkrupp Nucera (formerly thyssenkrupp Electrolysis) is a global leader in alkaline water electrolysis with over 600 projects worldwide.",
          companyProfile: {
            name: "thyssenkrupp Nucera",
            technology: "Advanced Alkaline Electrolysis",
            experience: "Over 60 years in electrolysis",
            market_share: "Leading position in alkaline technology"
          },
          projectData: {
            "NEOM Green Hydrogen Project": {
              location: "Saudi Arabia",
              capacity: "2.2 GW electrolyser capacity",
              hydrogen_production: "600 tonnes/day",
              status: "Under construction",
              completion: "2026",
              significance: "World's largest green hydrogen project"
            },
            "Air Products Louisiana": {
              location: "USA",
              capacity: "750 MW electrolyser",
              application: "Industrial hydrogen production",
              investment: "$4.5 billion"
            },
            "Reliance Industries": {
              location: "India",
              capacity: "Multiple GW-scale projects planned",
              application: "Green hydrogen for petrochemicals"
            }
          },
          technologyFeatures: {
            "Advanced Alkaline Technology": {
              efficiency: "Up to 70% (HHV)",
              current_density: "Up to 400 mA/cm²",
              operating_pressure: "Up to 30 bar",
              stack_lifetime: ">90,000 hours",
              cell_area: "Up to 4 m²"
            },
            "Scalability": {
              single_stack_power: "Up to 20 MW",
              hydrogen_production: "Up to 4,000 Nm³/h per stack",
              modular_design: "Multiple stacks in parallel"
            }
          },
          manufacturingCapabilities: [
            "Gigawatt-scale production facilities",
            "Automated stack assembly",
            "In-house electrode production",
            "Advanced quality control systems",
            "Global service network"
          ],
          competitiveAdvantages: [
            "Lower capital costs compared to PEM",
            "Proven long-term reliability",
            "No precious metal catalysts required",
            "Excellent scalability to GW levels",
            "Established supply chain",
            "Lower operating costs"
          ],
          challengesAndSolutions: [
            {
              challenge: "Lower current density vs PEM",
              solution: "Advanced electrode designs and optimized cell geometry"
            },
            {
              challenge: "Slower response to load changes",
              solution: "Improved control systems and electrolyte management"
            },
            {
              challenge: "Corrosive electrolyte handling",
              solution: "Advanced materials and containment systems"
            }
          ]
        },
        order: 4,
        estimatedTime: 25
      },
      {
        moduleId: insertedModules[3].id,
        title: "Electrolyser Stack Design & Manufacturing Experiment",
        type: "experiment",
        content: {
          objective: "Design and analyze a laboratory-scale electrolyser to understand component functions and performance optimization",
          background: "This experiment demonstrates the key principles of electrolyser design including electrode selection, electrolyte optimization, and performance measurement.",
          materials: [
            "Electrolyser test cell (transparent)",
            "Nickel mesh electrodes (cathode and anode)",
            "Platinum wire electrodes (for comparison)",
            "KOH pellets (analytical grade)",
            "Distilled water",
            "DC power supply (0-10V, 0-5A)",
            "Multimeter",
            "Gas collection tubes",
            "Thermometer",
            "pH meter",
            "Safety equipment (gloves, goggles)"
          ],
          safetyPrecautions: [
            "Handle KOH with extreme care (caustic)",
            "Work in well-ventilated area",
            "No open flames near hydrogen gas",
            "Use proper electrical safety procedures",
            "Wear appropriate PPE at all times"
          ],
          procedure: [
            {
              step: 1,
              action: "Prepare electrolyte solutions",
              details: "Mix KOH solutions at 10%, 20%, and 30% concentrations by weight"
            },
            {
              step: 2,
              action: "Set up electrolyser cell",
              details: "Install electrodes with 2 cm spacing, fill with electrolyte"
            },
            {
              step: 3,
              action: "Measure IV characteristics",
              details: "Record current and voltage from 0V to 5V in 0.2V steps"
            },
            {
              step: 4,
              action: "Calculate efficiency",
              details: "Measure gas production rates and calculate energy efficiency"
            },
            {
              step: 5,
              action: "Test different conditions",
              details: "Vary temperature (25°C, 40°C, 60°C) and electrolyte concentration"
            },
            {
              step: 6,
              action: "Compare electrode materials",
              details: "Test nickel vs platinum electrodes for performance differences"
            }
          ],
          expectedResults: {
            "Optimal KOH concentration": "20-30% for maximum conductivity",
            "Temperature effect": "Higher temperature reduces overpotential",
            "Electrode comparison": "Platinum shows lower overpotential but higher cost",
            "Typical efficiency": "60-65% at laboratory scale"
          },
          dataAnalysis: [
            "Plot IV curves for different conditions",
            "Calculate energy consumption (kWh/Nm³ H₂)",
            "Determine optimal operating parameters",
            "Compare with industrial benchmarks"
          ],
          industrialConnections: [
            "Scaling principles from lab to MW systems",
            "Material selection criteria for commercial applications",
            "Cost optimization strategies",
            "Performance prediction models"
          ]
        },
        order: 5,
        estimatedTime: 30
      }
    ];

    // Insert all lessons
    const allLessons = [...solarLessons, ...windLessons, ...hydrogenLessons, ...electrolyserLessons];
    const insertedLessons = await db.insert(lessons).values(allLessons).returning();

    // Seed some lesson progress
    await db.insert(lessonProgress).values([
      { userId: user.id, lessonId: insertedLessons[0].id, completed: true, score: 100, timeSpent: 10, completedAt: new Date() },
      { userId: user.id, lessonId: insertedLessons[1].id, completed: false, score: 0, timeSpent: 5 }
    ]);

    // Create interactive questions for lessons
    const questionsData = [
      // Solar case study questions
      {
        lessonId: insertedLessons[1].id, // Gujarat Solar Park case study
        type: "case_analysis",
        question: "Based on the Kamuthi Solar Park data, calculate the energy density (MW per acre) and compare it with the global average of 4-6 MW per acre for solar farms.",
        correctAnswer: "0.26 MW per acre (648 MW ÷ 2,500 acres). This is below global average, indicating potential for optimization.",
        explanation: "The lower energy density could be due to spacing requirements for maintenance, local regulations, or older panel technology. Modern installations can achieve higher densities.",
        caseStudyData: {
          given_data: { capacity: "648 MW", area: "2,500 acres" },
          calculation_steps: ["Divide total capacity by total area", "Compare with global benchmarks", "Analyze reasons for difference"]
        },
        points: 15,
        order: 1
      },
      {
        lessonId: insertedLessons[2].id, // Solar experiment
        type: "multiple_choice",
        question: "In the solar panel efficiency experiment, which factor would cause the MOST significant reduction in power output?",
        options: [
          "Tilting panel from 90° to 45°",
          "Placing red filter over panel",
          "Covering 25% of panel with opaque material",
          "Reducing light intensity by 20%"
        ],
        correctAnswer: "Covering 25% of panel with opaque material",
        explanation: "Partial shading can cause disproportionate power loss due to bypass diodes and hot spot formation. Even small shadows can reduce output by 50% or more.",
        points: 10,
        order: 2
      },
      // Wind diagram questions
      {
        lessonId: insertedLessons[3].id, // Wind turbine components
        type: "diagram_label",
        question: "Label the components of the wind turbine and explain the function of each numbered part.",
        diagram: "https://images.unsplash.com/photo-1548337138-e87d889cc369?w=600&h=400&fit=crop",
        correctAnswer: "1: Rotor blades - capture wind energy; 2: Nacelle - houses generator; 3: Tower - supports structure; 4: Foundation - anchors turbine",
        explanation: "Each component plays a crucial role in converting wind kinetic energy to electrical energy efficiently and safely.",
        points: 12,
        order: 1
      },
      // Offshore wind case study
      {
        lessonId: insertedLessons[4].id, // Offshore wind case study
        type: "case_analysis",
        question: "Analyze the trade-offs between offshore and onshore wind installations for India's renewable energy goals. Consider technical, economic, and social factors.",
        correctAnswer: "Offshore: Higher wind speeds, no land conflicts, but higher costs and technical challenges. Onshore: Lower costs, easier maintenance, but land acquisition and community issues.",
        explanation: "The choice depends on specific location factors, grid requirements, and long-term energy strategy. Both are needed for India's renewable targets.",
        caseStudyData: {
          comparison_matrix: {
            wind_resource: { offshore: "Excellent (7-9 m/s)", onshore: "Good (5-7 m/s)" },
            cost: { offshore: "High (₹8-10 crore/MW)", onshore: "Lower (₹5-6 crore/MW)" },
            land_use: { offshore: "No land conflicts", onshore: "Significant land requirements" }
          }
        },
        points: 20,
        order: 2
      },
      // Hydrogen simulation questions
      {
        lessonId: insertedLessons[5].id, // Electrolysis simulation
        type: "calculation",
        question: "In the electrolysis simulation, if the efficiency is 75% and you input 100 kWh of renewable electricity, how much hydrogen (in kg) can you produce? (Note: 1 kg H₂ requires 39.4 kWh at 100% efficiency)",
        correctAnswer: "1.9 kg",
        explanation: "Calculation: (100 kWh × 0.75 efficiency) ÷ 39.4 kWh/kg = 75 ÷ 39.4 = 1.9 kg of hydrogen",
        caseStudyData: {
          formula: "Hydrogen produced (kg) = (Electricity input × Efficiency) ÷ Energy per kg H₂",
          given_values: { electricity: "100 kWh", efficiency: "75%", energy_per_kg: "39.4 kWh/kg" }
        },
        points: 15,
        order: 1
      },
      // Green steel case study
      {
        lessonId: insertedLessons[6].id, // Green steel case study
        type: "case_analysis",
        question: "Calculate the hydrogen requirement and CO₂ emission reduction for producing 1 million tonnes of green steel compared to traditional steel production.",
        correctAnswer: "Hydrogen needed: 55,000 tonnes; CO₂ reduction: 1.9 million tonnes (assuming 2 tonnes CO₂ per tonne traditional steel)",
        explanation: "Green steel production eliminates most CO₂ emissions from steel making, requiring significant hydrogen infrastructure but offering substantial environmental benefits.",
        caseStudyData: {
          production_volume: "1 million tonnes steel",
          hydrogen_ratio: "55 kg H₂ per tonne steel",
          emission_factor: "2 tonnes CO₂ per tonne traditional steel",
          reduction_percentage: "95%"
        },
        points: 25,
        order: 2
      },
      // Electrolyser technology questions
      {
        lessonId: insertedLessons[7].id, // Electrolyser fundamentals
        type: "calculation",
        question: "An alkaline electrolyser operates at 2.0V with 65% efficiency (HHV). Calculate the energy consumption in kWh per kg of hydrogen produced. Given: H₂ HHV = 39.4 kWh/kg",
        correctAnswer: "60.6 kWh/kg H₂",
        explanation: "Energy consumption = (Cell voltage × 26.8 Ah/mol H₂ × 2 mol/kg) / Efficiency = (2.0V × 53.6 Ah/kg) / 0.65 = 164.9 Wh/kg = 60.6 kWh/kg",
        caseStudyData: {
          formula: "Energy = (Voltage × Faraday constant × moles) / Efficiency",
          given_values: { voltage: "2.0V", efficiency: "65%", hhv: "39.4 kWh/kg" },
          theoretical_minimum: "39.4 kWh/kg at 100% efficiency"
        },
        points: 20,
        order: 1
      },
      {
        lessonId: insertedLessons[8].id, // Alkaline vs PEM comparison
        type: "diagram_label",
        question: "Label the key components of both alkaline and PEM electrolysers and explain the fundamental differences in their operation.",
        diagram: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop",
        correctAnswer: "Alkaline: KOH electrolyte, nickel electrodes, porous separator. PEM: Solid membrane, platinum catalysts, pure water feed.",
        explanation: "Alkaline uses liquid electrolyte and operates at lower current density but lower cost. PEM uses solid membrane for faster response and higher power density.",
        caseStudyData: {
          key_differences: {
            electrolyte: "Alkaline: 20-30% KOH liquid, PEM: Solid polymer membrane",
            catalysts: "Alkaline: Nickel-based (low cost), PEM: Platinum/Iridium (precious metals)",
            operating_conditions: "Alkaline: 70-90°C, 1-30 bar, PEM: 60-80°C, 1-80 bar"
          }
        },
        points: 15,
        order: 2
      },
      {
        lessonId: insertedLessons[9].id, // Siemens case study
        type: "case_analysis",
        question: "Analyze Siemens Silyzer 300 technology advantages and calculate hydrogen production cost assuming 4¢/kWh electricity price and 75% efficiency.",
        correctAnswer: "Electricity cost: $2.13/kg H₂. Total production cost: $3-4/kg H₂ including CAPEX/OPEX.",
        explanation: "At 75% efficiency: 39.4 kWh/kg ÷ 0.75 = 52.5 kWh/kg actual consumption. Cost = 52.5 × $0.04 = $2.10/kg for electricity alone.",
        caseStudyData: {
          silyzer_300_specs: {
            capacity: "17.5 MW per module",
            efficiency: "75% HHV",
            hydrogen_purity: "99.999%",
            response_time: "<1 second"
          },
          cost_breakdown: {
            electricity: "$2.10/kg (largest component)",
            capex_amortization: "$0.50-0.80/kg",
            opex_maintenance: "$0.20-0.30/kg",
            water_other: "$0.10-0.20/kg"
          },
          market_applications: ["Grid balancing", "Industrial hydrogen", "Renewable energy storage"]
        },
        points: 25,
        order: 3
      },
      {
        lessonId: insertedLessons[10].id, // thyssenkrupp case study
        type: "case_analysis",
        question: "Evaluate thyssenkrupp Nucera's role in the NEOM project and analyze the scalability challenges for 2.2 GW electrolyser deployment.",
        correctAnswer: "NEOM represents unprecedented scale requiring 110+ stacks of 20 MW each. Key challenges: manufacturing capacity, supply chain, grid integration, and hydrogen storage/transport.",
        explanation: "The NEOM project's 2.2 GW capacity will produce 600 tonnes H₂/day, requiring massive manufacturing scale-up and new approaches to electrolyser deployment.",
        caseStudyData: {
          neom_project_scale: {
            electrolyser_capacity: "2.2 GW",
            hydrogen_production: "600 tonnes/day",
            renewable_power: "4 GW wind + solar",
            ammonia_production: "1.2 million tonnes/year",
            investment: "$5 billion"
          },
          scaling_challenges: [
            "Manufacturing capacity: Need 100x current production rates",
            "Supply chain: Secure materials for thousands of stacks",
            "Quality control: Maintain performance at massive scale",
            "Installation: Coordinate construction of massive facility",
            "Grid integration: Handle 2.2 GW variable load",
            "Hydrogen handling: Store and process 600 tonnes/day safely"
          ],
          competitive_advantages: [
            "Proven alkaline technology at scale",
            "Lower CAPEX than PEM alternatives",
            "Established supply chain partnerships",
            "Long operational experience"
          ]
        },
        points: 30,
        order: 4
      },
      {
        lessonId: insertedLessons[11].id, // Electrolyser experiment
        type: "multiple_choice",
        question: "In the electrolyser design experiment, which factor would have the GREATEST impact on improving hydrogen production efficiency?",
        options: [
          "Increasing KOH concentration from 20% to 30%",
          "Raising temperature from 25°C to 60°C",
          "Switching from nickel to platinum electrodes",
          "Reducing electrode spacing from 2cm to 1cm"
        ],
        correctAnswer: "Raising temperature from 25°C to 60°C",
        explanation: "Temperature increase significantly reduces overpotentials and improves kinetics. Every 10°C increase can reduce cell voltage by 20-30 mV, directly improving efficiency.",
        caseStudyData: {
          efficiency_factors: {
            temperature: "Major impact - reduces overpotentials, improves kinetics",
            electrolyte_concentration: "Moderate impact - optimizes conductivity",
            electrode_material: "Significant but costly - reduces overpotentials",
            electrode_spacing: "Minor impact - mainly affects resistance"
          },
          industrial_implications: [
            "Heat management critical in large stacks",
            "Temperature control systems essential",
            "Heat recovery opportunities",
            "Balance between efficiency and equipment lifetime"
          ]
        },
        points: 15,
        order: 5
      }
    ];

    await db.insert(questions).values(questionsData);

    // Issue a demo certificate
    await db.insert(certificates).values({
      userId: user.id,
      moduleId: insertedModules[0].id,
      certificateCode: "CERT-DEMO-0001"
    });

    console.log("Database seeded successfully with enhanced content");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}