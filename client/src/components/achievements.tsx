import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Flame, Award, Trophy, Zap } from "lucide-react";
import { Achievement, LeaderboardEntry } from "@/lib/types";

export default function Achievements() {
  const { data: achievements } = useQuery<Achievement[]>({
    queryKey: ["/api/user/2/badges"], // Mock user ID
  });

  const { data: leaderboard } = useQuery<LeaderboardEntry[]>({
    queryKey: ["/api/leaderboard"],
  });

  // Mock data for demo
  const mockAchievements = [
    {
      id: 1,
      name: "Eco Explorer",
      description: "First module completed",
      icon: "flame",
      color: "from-warning to-orange-500",
      earned: true,
    },
    {
      id: 2,
      name: "Solar Specialist",
      description: "Solar module mastery",
      icon: "zap",
      color: "from-primary to-green-600",
      earned: true,
    },
    {
      id: 3,
      name: "Rising Star",
      description: "Olympiad qualifier",
      icon: "trophy",
      color: "from-secondary to-blue-600",
      earned: true,
    },
    {
      id: 4,
      name: "Hydrogen Hero",
      description: "80% progress",
      icon: "award",
      color: "from-accent to-purple-600",
      earned: false,
      progress: 80,
    },
  ];

  const mockLeaderboard = [
    {
      rank: 1,
      user: {
        id: 2,
        name: "Arjun K.",
        grade: "Grade 10-A",
        profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      },
      points: 1890,
    },
    {
      rank: 2,
      user: {
        id: 3,
        name: "Kavya M.",
        grade: "Grade 10-C",
        profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
      },
      points: 1567,
    },
    {
      rank: 3,
      user: {
        id: 4,
        name: "Rohan S.",
        grade: "Grade 10-B",
        profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      },
      points: 1434,
    },
    {
      rank: 4,
      user: {
        id: 1,
        name: "You (Priya)",
        grade: "Grade 10-B",
        profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=40&h=40&fit=crop&crop=face",
      },
      points: 1250,
      isCurrentUser: true,
    },
  ];

  const achievementIcons = {
    flame: Flame,
    zap: Zap,
    trophy: Trophy,
    award: Award,
  };

  const achievementsToShow = achievements || mockAchievements;
  const leaderboardToShow = leaderboard || mockLeaderboard;

  return (
    <section className="py-8 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Achievements Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Your Achievements</h2>
              <Button variant="ghost" className="text-primary hover:text-primary/80">
                View All
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {achievementsToShow.map((achievement) => {
                const IconComponent = achievementIcons[achievement.icon as keyof typeof achievementIcons] || Award;
                
                return (
                  <Card 
                    key={achievement.id} 
                    className={`text-center relative ${
                      !achievement.earned ? 'border-2 border-dashed border-accent/30' : ''
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className={`w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-full flex items-center justify-center mx-auto mb-3 ${
                        !achievement.earned ? 'opacity-50' : ''
                      }`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-bold text-sm text-slate-900 mb-1">{achievement.name}</h3>
                      <p className={`text-xs ${achievement.earned ? 'text-slate-600' : 'text-accent'}`}>
                        {achievement.earned ? achievement.description : `${achievement.progress}% progress`}
                      </p>
                      
                      {!achievement.earned && achievement.progress && (
                        <div className="absolute top-2 right-2">
                          <div className="w-6 h-6 bg-accent text-white rounded-full flex items-center justify-center text-xs font-bold animate-pulse">
                            !
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Leaderboard Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Class Leaderboard</h2>
              <span className="text-sm text-slate-600">This Week</span>
            </div>
            
            <Card className="bg-white">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {leaderboardToShow.map((entry) => (
                    <div 
                      key={entry.user.id}
                      className={`flex items-center space-x-4 p-3 rounded-lg ${
                        entry.isCurrentUser 
                          ? 'bg-primary/5 border border-primary/20' 
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm text-white ${
                        entry.rank === 1 ? 'bg-warning' : 
                        entry.rank === 2 ? 'bg-slate-400' : 
                        entry.rank === 3 ? 'bg-orange-400' : 
                        'bg-slate-300'
                      }`}>
                        {entry.rank}
                      </div>
                      <Avatar>
                        <AvatarImage src={entry.user.profileImage} alt={entry.user.name} />
                        <AvatarFallback>
                          {entry.user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className={`font-semibold ${entry.isCurrentUser ? 'text-primary' : 'text-slate-900'}`}>
                          {entry.user.name}
                        </p>
                        <p className="text-sm text-slate-600">{entry.user.grade}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${entry.isCurrentUser ? 'text-primary' : 'text-slate-900'}`}>
                          {entry.points.toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-500">points</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <Button variant="ghost" className="w-full text-primary hover:text-primary/80">
                    View Full Leaderboard
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
