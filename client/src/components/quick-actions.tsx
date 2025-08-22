import { Play, Trophy, Clock, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useLocation } from "wouter";

interface QuickActionsProps {
  currentModule?: {
    id: number;
    title: string;
    progress: number;
  };
  dailyChallenge?: {
    id: number;
    title: string;
    description: string;
    points: number;
    estimatedTime: number;
  };
  onNavigateToLearn?: () => void;
}

export default function QuickActions({ currentModule, dailyChallenge, onNavigateToLearn }: QuickActionsProps) {
  const [, setLocation] = useLocation();

  const handleContinueModule = () => {
    if (currentModule) {
      setLocation(`/module/${currentModule.id}`);
    } else {
      // If no current module, go to learn page to select one
      onNavigateToLearn?.();
    }
  };

  const handleStartChallenge = () => {
    if (dailyChallenge) {
      // For now, navigate to learn page - could be enhanced to go to specific challenge
      onNavigateToLearn?.();
    }
  };
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Continue Learning Card */}
          <div className="bg-gradient-to-br from-primary to-green-600 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500"></div>
            </div>
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Play className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Continue Learning</h3>
                  <p className="text-white/80 text-sm">
                    {currentModule?.title || "Select a module to start learning"}
                  </p>
                </div>
              </div>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/80">Progress</span>
                  <span className="text-sm font-semibold">{currentModule?.progress || 0}%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                                  <div 
                  className="bg-white h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${currentModule?.progress || 0}%` }}
                ></div>
                </div>
              </div>
              <Button 
                className="bg-white text-primary font-semibold hover:bg-slate-100 w-full"
                onClick={handleContinueModule}
              >
                Continue Module
              </Button>
            </div>
          </div>

          {/* Daily Challenge Card */}
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">Daily Challenge</h3>
                  <p className="text-slate-600 text-sm">Earn bonus points</p>
                </div>
              </div>
              
              <div className="bg-slate-50 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-slate-900 mb-2">
                  {dailyChallenge?.title || "Complete challenges to earn bonus points"}
                </h4>
                <p className="text-slate-600 text-sm mb-3">
                  {dailyChallenge?.description || "Test your knowledge about factors affecting solar panel performance."}
                </p>
                
                <div className="flex items-center space-x-4 text-sm">
                  <span className="flex items-center space-x-1 text-warning">
                    <Coins className="w-4 h-4" />
                    <span>+{dailyChallenge?.points || 100} points</span>
                  </span>
                  <span className="flex items-center space-x-1 text-slate-500">
                    <Clock className="w-4 h-4" />
                    <span>{dailyChallenge?.estimatedTime || 5} min</span>
                  </span>
                </div>
              </div>
              
              <Button 
                className="bg-secondary text-white hover:bg-secondary/90 w-full"
                onClick={handleStartChallenge}
              >
                Start Challenge
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
