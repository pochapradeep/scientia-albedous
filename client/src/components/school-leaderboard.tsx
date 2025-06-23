import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, TrendingUp } from "lucide-react";

interface SchoolLeaderboardProps {
  currentUser: {
    id: number;
    name: string;
    points: number;
    profileImage?: string;
  };
}

export default function SchoolLeaderboard({ currentUser }: SchoolLeaderboardProps) {
  // Mock data for school-wide leaderboard
  const schoolLeaderboard = [
    {
      rank: 47,
      user: {
        id: 1,
        name: "Aarav Patel",
        grade: "Grade 12-A",
        profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      },
      points: 2890,
    },
    {
      rank: 48,
      user: {
        id: currentUser.id,
        name: currentUser.name,
        grade: "Grade 10-B",
        profileImage: currentUser.profileImage,
      },
      points: currentUser.points,
      isCurrentUser: true,
    },
    {
      rank: 49,
      user: {
        id: 3,
        name: "Sneha Reddy",
        grade: "Grade 11-C",
        profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
      },
      points: 1180,
    },
  ];

  // Mock data for class-weighted ranking
  const classRanking = [
    {
      class: "Grade 10-A",
      rank: 2,
      avgPoints: 1567,
      trend: "up",
    },
    {
      class: "Grade 10-B",
      rank: 3,
      avgPoints: 1434,
      trend: "up",
      isCurrentClass: true,
    },
    {
      class: "Grade 10-C",
      rank: 4,
      avgPoints: 1312,
      trend: "down",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* School-wide Leaderboard */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">DPS Vizag Ranking</h3>
            <span className="text-sm text-slate-600">School-wide</span>
          </div>
          
          <div className="space-y-3">
            {schoolLeaderboard.map((entry) => (
              <div 
                key={entry.user.id}
                className={`flex items-center space-x-3 p-3 rounded-lg ${
                  entry.isCurrentUser 
                    ? 'bg-primary/5 border border-primary/20' 
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                  entry.isCurrentUser ? 'bg-primary text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  #{entry.rank}
                </div>
                <Avatar className="w-8 h-8">
                  <AvatarImage src={entry.user.profileImage} alt={entry.user.name} />
                  <AvatarFallback className="text-xs">
                    {entry.user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className={`font-semibold text-sm ${entry.isCurrentUser ? 'text-primary' : 'text-slate-900'}`}>
                    {entry.user.name}
                  </p>
                  <p className="text-xs text-slate-600">{entry.user.grade}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-sm ${entry.isCurrentUser ? 'text-primary' : 'text-slate-900'}`}>
                    {entry.points.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500">pts</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Class Rankings */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Class Rankings</h3>
            <span className="text-sm text-slate-600">Grade 10</span>
          </div>
          
          <div className="space-y-3">
            {classRanking.map((entry) => (
              <div 
                key={entry.class}
                className={`flex items-center space-x-3 p-3 rounded-lg ${
                  entry.isCurrentClass 
                    ? 'bg-primary/5 border border-primary/20' 
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                  entry.rank === 1 ? 'bg-warning text-white' : 
                  entry.rank === 2 ? 'bg-slate-400 text-white' : 
                  entry.rank === 3 ? 'bg-orange-400 text-white' : 
                  entry.isCurrentClass ? 'bg-primary text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  {entry.rank === 1 ? <Trophy className="w-4 h-4" /> : `#${entry.rank}`}
                </div>
                <div className="flex-1">
                  <p className={`font-semibold text-sm ${entry.isCurrentClass ? 'text-primary' : 'text-slate-900'}`}>
                    {entry.class}
                  </p>
                  <div className="flex items-center space-x-1">
                    <p className="text-xs text-slate-600">Avg: {entry.avgPoints} pts</p>
                    <TrendingUp className={`w-3 h-3 ${
                      entry.trend === 'up' ? 'text-green-500' : 'text-red-500'
                    }`} />
                  </div>
                </div>
                {entry.isCurrentClass && (
                  <div className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                    Your Class
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}