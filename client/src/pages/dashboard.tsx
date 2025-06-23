import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import QuickActions from "@/components/quick-actions";
import LearningModules from "@/components/learning-modules";
import Achievements from "@/components/achievements";
import UpcomingEvents from "@/components/upcoming-events";
import MobileNavigation from "@/components/mobile-navigation";
import { Button } from "@/components/ui/button";
import { User, BookOpen, Award, Calendar } from "lucide-react";
import { DashboardData } from "@/lib/types";

export default function Dashboard() {
  // Mock user ID for demo - in real app this would come from auth
  const userId = 2;
  const [activeSection, setActiveSection] = useState<'profile' | 'learn' | 'achievements' | 'events'>('profile');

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

  const navigationItems = [
    { id: 'profile', label: 'Your Profile', icon: User },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'events', label: 'Events', icon: Calendar },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <div>
            <HeroSection 
              user={dashboardData.user}
              weeklyGoal={dashboardData.weeklyGoal}
              nextBadge={dashboardData.nextBadge}
            />
            <QuickActions 
              currentModule={dashboardData.currentModule}
              dailyChallenge={dashboardData.dailyChallenge}
            />
          </div>
        );
      case 'learn':
        return <LearningModules />;
      case 'achievements':
        return <Achievements />;
      case 'events':
        return <UpcomingEvents />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-0">
      <Header 
        user={dashboardData.user} 
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Content Section */}
      <div className="min-h-screen">
        {renderSection()}
      </div>

      <MobileNavigation 
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
    </div>
  );
}
