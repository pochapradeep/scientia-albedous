import { Bell, Menu, Coins, User, BookOpen, Award, Calendar, Info, Users, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface HeaderProps {
  user: {
    id: number;
    name: string;
    points: number;
    profileImage?: string;
  };
  activeSection?: string;
  onSectionChange?: (section: 'profile' | 'learn' | 'community' | 'events' | 'chatbot' | 'about') => void;
}

export default function Header({ user, activeSection, onSectionChange }: HeaderProps) {
  const navigationItems = [
    { id: 'profile', label: 'Dashboard', icon: User },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'chatbot', label: 'Your Chatbot', icon: Bot },
    { id: 'about', label: 'About Us', icon: Info },
  ];
  return (
    <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-green-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">SCIENTIA</h1>
              <p className="text-xs text-slate-500 hidden sm:block">Green Energy Learning</p>
            </div>
          </div>

          {/* Navigation Menu (Desktop) */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  className={`flex items-center space-x-2 px-4 py-2 transition-colors ${
                    isActive 
                      ? 'text-primary bg-primary/10' 
                      : 'text-slate-700 hover:text-primary hover:bg-primary/5'
                  }`}
                  onClick={() => onSectionChange?.(item.id as any)}
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="font-medium">{item.label}</span>
                </Button>
              );
            })}
          </nav>

          {/* User Profile and Points */}
          <div className="flex items-center space-x-4">
            {/* Points Display */}
            <div className="hidden sm:flex items-center space-x-2 bg-warning/10 px-3 py-1 rounded-full">
              <Coins className="w-4 h-4 text-warning" />
              <span className="font-semibold text-warning">{user.points.toLocaleString()}</span>
            </div>
            
            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </Button>
            
            {/* Profile Avatar */}
            <div className="relative">
              <Avatar className="border-2 border-primary">
                <AvatarImage src={user.profileImage} alt={user.name} />
                <AvatarFallback className="bg-primary text-white">
                  {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-xs text-white font-bold">3</span>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
