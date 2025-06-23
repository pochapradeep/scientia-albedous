import { Flame, Target, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface HeroSectionProps {
  user: {
    id: number;
    name: string;
    streak: number;
  };
  weeklyGoal: {
    current: number;
    target: number;
    percentage: number;
  };
  nextBadge: {
    name: string;
    progress: number;
    modulesLeft: number;
  };
}

export default function HeroSection({ user, weeklyGoal, nextBadge }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
            Welcome back, <span className="text-primary">{user.name}</span>! 🌱
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Continue your journey towards a sustainable future. You're just {nextBadge.modulesLeft} modules away from your next badge!
          </p>
        </div>

        {/* Progress Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Daily Streak */}
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Flame className="w-6 h-6 text-warning" />
                </div>
                <span className="text-2xl font-bold text-warning">{user.streak}</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">Day Streak</h3>
              <p className="text-sm text-slate-600">Keep it going!</p>
            </CardContent>
          </Card>

          {/* Weekly Goal */}
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-secondary" />
                </div>
                <span className="text-2xl font-bold text-secondary">{weeklyGoal.current}/{weeklyGoal.target}</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">Weekly Goal</h3>
              <Progress value={weeklyGoal.percentage} className="mb-2" />
              <p className="text-sm text-slate-600">{weeklyGoal.percentage}% complete</p>
            </CardContent>
          </Card>

          {/* Next Badge */}
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <span className="text-2xl font-bold text-accent">{nextBadge.progress}%</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">{nextBadge.name}</h3>
              <Progress value={nextBadge.progress} className="mb-2" />
              <p className="text-sm text-slate-600">{nextBadge.modulesLeft} modules left</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
