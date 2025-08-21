import { useQuery } from "@tanstack/react-query";
import { Clock, Coins, Star, Lock, Play, CheckCircle, ArrowRight, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ModuleWithProgress } from "@/lib/types";

export default function LearningModules() {
  // Get user ID from localStorage
  const storedUserRaw = typeof window !== "undefined" ? localStorage.getItem("user") : null;
  const storedUser = storedUserRaw ? JSON.parse(storedUserRaw) : undefined as any;
  const currentUserId: number | undefined = storedUser?.id;

  const { data: modules, isLoading } = useQuery<ModuleWithProgress[]>({
    queryKey: ["/api/modules"],
  });

  // Fetch real progress data for the user
  const { data: modulesProgress } = useQuery<any[]>({
    queryKey: [`/api/user/${currentUserId}/modules-progress`],
    enabled: !!currentUserId,
  });

  const moduleData = [
    {
      id: 1,
      title: "Solar Power Basics",
      description: "Learn how solar panels convert sunlight into electricity and their applications.",
      category: "Solar Energy",
      difficulty: "Beginner",
      estimatedTime: 45,
      points: 200,
      imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=200&fit=crop",
      isLocked: false,
      completed: true,
      stars: 3,
      progress: 100
    },
    {
      id: 2,
      title: "Wind Power Systems",
      description: "Understand wind turbine technology and offshore wind farms.",
      category: "Wind Energy",
      difficulty: "Intermediate",
      estimatedTime: 35,
      points: 150,
      imageUrl: "https://images.unsplash.com/photo-1548337138-e87d889cc369?w=400&h=200&fit=crop",
      isLocked: false,
      completed: false,
      progress: 65
    },
    {
      id: 3,
      title: "Green Hydrogen Tech",
      description: "Advanced course on hydrogen production and supply chains.",
      category: "Hydrogen",
      difficulty: "Advanced",
      estimatedTime: 60,
      points: 300,
      imageUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=200&fit=crop",
      isLocked: true,
      completed: false,
      progress: 0
    },
    {
      id: 4,
      title: "Smart Grid Systems",
      description: "Learn about intelligent electricity distribution networks.",
      category: "Smart Grids",
      difficulty: "Intermediate",
      estimatedTime: 40,
      points: 180,
      imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop",
      isLocked: false,
      completed: false,
      progress: 0
    },
    {
      id: 5,
      title: "Energy Storage",
      description: "Explore battery technologies and grid-scale storage solutions.",
      category: "Storage",
      difficulty: "Intermediate",
      estimatedTime: 50,
      points: 220,
      imageUrl: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400&h=200&fit=crop",
      isLocked: false,
      completed: false,
      progress: 0
    },
    {
      id: 6,
      title: "Career Pathways",
      description: "Discover job opportunities and educational routes in renewable energy.",
      category: "Career",
      difficulty: "All Levels",
      estimatedTime: 30,
      points: 100,
      imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=200&fit=crop",
      isLocked: false,
      completed: false,
      progress: 0
    }
  ];

  const modulesToShow = modules || moduleData;

  if (isLoading) {
    return (
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="w-full h-32 bg-slate-200 rounded-lg mb-4"></div>
                  <div className="h-4 bg-slate-200 rounded mb-2"></div>
                  <div className="h-3 bg-slate-200 rounded w-3/4"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Learning Modules</h2>
            <p className="text-slate-600">Explore renewable energy technologies</p>
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary/80">
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modulesToShow.map((module) => {
            // Get real progress data for this module
            const moduleProgress = modulesProgress?.find((mp: any) => mp.moduleId === module.id);
            const progress = moduleProgress?.completionPercentage || 0;
            const completed = moduleProgress?.completed || false;
            
            return (
            <Card 
              key={module.id}
              className={`hover:shadow-lg transition-all duration-300 cursor-pointer ${
                progress > 0 && progress < 100 
                  ? 'border-2 border-primary/20' 
                  : 'border-2 border-transparent hover:border-primary/20'
              } ${module.isLocked ? 'opacity-75' : ''}`}
              onClick={() => !module.isLocked && (window.location.href = `/module/${module.id}`)}
            >
              <CardContent className="p-6">
                <div className="relative">
                  <img 
                    src={module.imageUrl} 
                    alt={module.title}
                    className="w-full h-32 object-cover rounded-lg mb-4"
                  />
                  {module.category === "Career" && (
                    <div className="absolute top-2 right-2 bg-accent text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse-slow">
                      SPECIAL
                    </div>
                  )}
                  {module.id === 3 && (
                    <div className="absolute top-2 right-2 bg-accent text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse-slow">
                      NEW
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  {completed ? (
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Completed
                    </Badge>
                  ) : progress > 0 ? (
                    <Badge className="bg-secondary/10 text-secondary hover:bg-secondary/20">
                      In Progress
                    </Badge>
                  ) : module.isLocked ? (
                    <Badge variant="secondary">
                      <Lock className="w-3 h-3 mr-1" />
                      Locked
                    </Badge>
                  ) : (
                    <Badge variant="outline">Available</Badge>
                  )}
                  
                  {completed && module.stars && (
                    <div className="flex items-center space-x-1">
                      {[...Array(module.stars)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                      ))}
                    </div>
                  )}
                  
                  {progress > 0 && progress < 100 && (
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{progress}%</span>
                    </div>
                  )}
                </div>
                
                <h3 className="font-bold text-lg text-slate-900 mb-2">{module.title}</h3>
                <p className="text-slate-600 text-sm mb-4">{module.description}</p>
                
                <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {Math.floor(module.estimatedTime / 5)} lessons
                  </span>
                  <span className="flex items-center">
                    <Coins className="w-4 h-4 mr-1 text-warning" />
                    +{module.points} points
                  </span>
                </div>
                
                {progress > 0 && progress < 100 && (
                  <Progress value={progress} className="mb-4" />
                )}
                
                {module.isLocked && (
                  <p className="text-xs text-accent mt-2 font-medium flex items-center">
                    <Info className="w-3 h-3 mr-1" />
                    Complete Wind Power to unlock
                  </p>
                )}
              </CardContent>
            </Card>
          );})}
        </div>
      </div>
    </section>
  );
}
