import { Bell, Menu, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface HeaderProps {
  user: {
    id: number;
    name: string;
    points: number;
    profileImage?: string;
  };
}

export default function Header({ user }: HeaderProps) {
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
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-slate-700 hover:text-primary font-medium transition-colors">Learn</a>
            <a href="#" className="text-slate-700 hover:text-primary font-medium transition-colors">Compete</a>
            <a href="#" className="text-slate-700 hover:text-primary font-medium transition-colors">Workshops</a>
            <a href="#" className="text-slate-700 hover:text-primary font-medium transition-colors">Careers</a>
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
