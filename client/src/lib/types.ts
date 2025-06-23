export interface DashboardData {
  user: {
    id: number;
    name: string;
    points: number;
    streak: number;
    profileImage?: string;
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
}

export interface LeaderboardEntry {
  rank: number;
  user: {
    id: number;
    name: string;
    grade: string;
    profileImage?: string;
  };
  points: number;
  isCurrentUser?: boolean;
}

export interface ModuleWithProgress {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  estimatedTime: number;
  points: number;
  imageUrl?: string;
  isLocked: boolean;
  progress?: number;
  completed?: boolean;
  stars?: number;
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  earned: boolean;
  progress?: number;
}

export interface UpcomingEvent {
  id: number;
  title: string;
  description: string;
  type: string;
  startDate: string;
  endDate: string;
  registrationEndDate?: string;
  maxParticipants?: number;
  currentParticipants: number;
  location?: string;
  isOnline: boolean;
  requirements?: string;
  prizes?: string;
  status: string;
  isRegistered?: boolean;
}
