import { Home, Book, Trophy, Calendar, User, Info, Users, Bot } from "lucide-react";

interface MobileNavigationProps {
  activeSection: string;
  onSectionChange: (section: 'profile' | 'learn' | 'community' | 'events' | 'chatbot' | 'about') => void;
}

type NavItem = { icon: any; label: string; id: 'profile' | 'learn' | 'community' | 'events' | 'chatbot' | 'about'; hasNotification?: boolean };

export default function MobileNavigation({ activeSection, onSectionChange }: MobileNavigationProps) {
  const navItems: NavItem[] = [
    { icon: User, label: "Dashboard", id: "profile" },
    { icon: Book, label: "Learn", id: "learn" },
    { icon: Users, label: "Community", id: "community" },
    { icon: Calendar, label: "Events", id: "events" },
    { icon: Bot, label: "Chatbot", id: "chatbot" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button 
              key={item.label}
              onClick={() => onSectionChange(item.id)}
              className={`flex flex-col items-center py-2 px-3 relative ${
                isActive 
                  ? 'text-primary' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <IconComponent className="w-5 h-5 mb-1" />
              <span className={`text-xs ${isActive ? 'font-medium' : ''}`}>
                {item.label}
              </span>
              
              {item.hasNotification && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
