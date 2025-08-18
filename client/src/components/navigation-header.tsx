import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  Users, 
  BookOpen, 
  Calendar,
  MessageSquare,
  Info,
  BarChart3,
  Video,
  Target,
  Wrench,
  Briefcase,
  HandHeart,
  GraduationCap
} from "lucide-react";
import { logoutAndRedirect } from "@/lib/utils";

interface NavigationHeaderProps {
  mode: 'student' | 'industry';
  currentPath: string;
  userInfo?: {
    name: string;
    status?: string;
    company?: string;
  };
  onLogout?: () => void;
}

export default function NavigationHeader({ mode, currentPath, userInfo, onLogout }: NavigationHeaderProps) {
  const navigationItems = mode === 'industry' ? [
    { id: 'industry-dashboard', label: 'Dashboard', icon: BarChart3, path: '/industry-dashboard' },
    { id: 'workshops', label: 'Workshops', icon: Wrench, path: '/workshops' },
    { id: 'talent-pool', label: 'Talent Pool', icon: Users, path: '/talent-pool' },
    { id: 'community', label: 'Community', icon: BookOpen, path: '/community' },
    { id: 'chatbot', label: 'AI Assistant', icon: MessageSquare, path: '/chatbot' },
    { id: 'sponsorship-packages', label: 'Investment Packages', icon: HandHeart, path: '/sponsorship-packages' },
    { id: 'about', label: 'About', icon: Info, path: '/about' }
  ] : [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, path: '/dashboard' },
    { id: 'community', label: 'Community', icon: BookOpen, path: '/community' },
    { id: 'workshops', label: 'Events', icon: Calendar, path: '/workshops' },
    { id: 'chatbot', label: 'Your Chatbot', icon: MessageSquare, path: '/chatbot' },
    { id: 'partnerships', label: 'Partnerships', icon: GraduationCap, path: '/partnerships' },
    { id: 'about', label: 'About Us', icon: Info, path: '/about' }
  ];

  const handleNavigation = (path: string) => {
    window.location.href = path;
  };

  const handleLogout = () => {
    if (onLogout) return onLogout();
    logoutAndRedirect("/");
  };

  return (
    <>
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {mode === 'industry' ? (
                <Building2 className="h-8 w-8 text-blue-600" />
              ) : (
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
              )}
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {mode === 'industry' ? 'Industry Portal' : 'SCIENTIA'}
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {mode === 'industry' 
                    ? (userInfo?.company || 'Renewable Energy Industry Portal')
                    : 'Renewable Energy Learning Ecosystem'
                  }
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {userInfo?.status && (
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  {userInfo.status}
                </Badge>
              )}
              {userInfo?.name && (
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {userInfo.name}
                </span>
              )}
              <Button variant="outline" onClick={handleLogout}>
                {mode === 'industry' ? 'Logout' : 'Switch Mode'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8 overflow-x-auto">
            {navigationItems.map(({ id, label, icon: Icon, path }) => (
              <button
                key={id}
                onClick={() => handleNavigation(path)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors whitespace-nowrap ${
                  currentPath === path
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}