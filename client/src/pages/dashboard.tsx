import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import QuickActions from "@/components/quick-actions";
import LearningModules from "@/components/learning-modules";
import Achievements from "@/components/achievements";
import UpcomingEvents from "@/components/upcoming-events";
import MobileNavigation from "@/components/mobile-navigation";
import { DashboardData } from "@/lib/types";

export default function Dashboard() {
  // Mock user ID for demo - in real app this would come from auth
  const userId = 1;

  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: [`/api/user/${userId}/dashboard`],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Unable to load dashboard</h2>
          <p className="text-gray-600">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-0">
      <Header user={dashboardData.user} />
      <HeroSection 
        user={dashboardData.user}
        weeklyGoal={dashboardData.weeklyGoal}
        nextBadge={dashboardData.nextBadge}
      />
      <QuickActions 
        currentModule={dashboardData.currentModule}
        dailyChallenge={dashboardData.dailyChallenge}
      />
      <LearningModules />
      <Achievements />
      <UpcomingEvents />
      <MobileNavigation />
    </div>
  );
}
