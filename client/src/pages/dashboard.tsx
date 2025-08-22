import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import QuickActions from "@/components/quick-actions";
import LearningModules from "@/components/learning-modules";
import Achievements from "@/components/achievements";
import UpcomingEvents from "@/components/upcoming-events";
import UpcomingEventCard from "@/components/upcoming-event-card";
import SchoolLeaderboard from "@/components/school-leaderboard";
import UserCommunities from "@/components/user-communities";
import About from "@/pages/about";
import Community from "@/pages/community";
import Chatbot from "@/pages/chatbot";
import MobileNavigation from "@/components/mobile-navigation";
import { Button } from "@/components/ui/button";
import { logoutAndRedirect } from "@/lib/utils";
import { User, BookOpen, Award, Calendar, Info, Users, Bot } from "lucide-react";
import { DashboardData } from "@/lib/types";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState<'profile' | 'learn' | 'community' | 'events' | 'chatbot' | 'about'>('profile');

  // Check for section query parameter on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const section = urlParams.get('section') as 'profile' | 'learn' | 'community' | 'events' | 'chatbot' | 'about';
    if (section && ['profile', 'learn', 'community', 'events', 'chatbot', 'about'].includes(section)) {
      setActiveSection(section);
    }
  }, []);

  // Get user ID from localStorage after login
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user.id;

  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: [`/api/user/${userId}/dashboard`],
    enabled: !!userId, // Only run query if userId exists
  });

  // Redirect to welcome if no user is logged in
  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Please log in</h2>
          <p className="text-gray-600 mb-4">You need to be logged in to access the dashboard.</p>
          <Button onClick={() => window.location.href = "/"} className="bg-emerald-600 hover:bg-emerald-700">
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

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
          <p className="text-gray-600 mb-4">Please try refreshing the page.</p>
          <Button onClick={() => window.location.href = "/"} className="bg-emerald-600 hover:bg-emerald-700">
            Back to Login
          </Button>
        </div>
      </div>
    );
  }

  const navigationItems = [
    { id: 'profile', label: 'Dashboard', icon: User },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'chatbot', label: 'Your Chatbot', icon: Bot },
    { id: 'about', label: 'About Us', icon: Info },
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
              onNavigateToLearn={() => setActiveSection('learn')}
            />
            <Achievements />
            
            {/* Upcoming Event Section */}
            <section className="py-8 bg-emerald-50 dark:bg-emerald-900/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Upcoming Event</h2>
                <UpcomingEventCard 
                  event={{
                    id: 1,
                    title: "Regional Renewable Energy Innovation Challenge",
                    description: "Design and present a renewable energy solution for rural communities. Top teams advance to state competition.",
                    startDate: "2025-06-28T09:00:00Z",
                    location: "DPS Vizag Innovation Lab",
                    maxParticipants: 50,
                    currentParticipants: 32,
                    isRegistered: false
                  }}
                  onRegister={(eventId) => {
                    console.log(`Registering for event ${eventId}`);
                    // Handle registration logic
                  }}
                />
              </div>
            </section>

            {/* School Leaderboard Section */}
            <section className="py-8 bg-blue-50 dark:bg-blue-900/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">School Rankings</h2>
                <SchoolLeaderboard currentUser={dashboardData.user} />
              </div>
            </section>

            {/* User Communities Section */}
            <UserCommunities />
          </div>
        );
      case 'learn':
        return <LearningModules />;
      case 'community':
        return <Community />;
      case 'events':
        return <UpcomingEvents />;
      case 'chatbot':
        return <Chatbot />;
      case 'about':
        return <About />;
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 flex justify-end">
        <Button variant="outline" onClick={() => logoutAndRedirect("/")}>Logout</Button>
      </div>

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
