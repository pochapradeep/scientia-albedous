import { Home, Book, Trophy, Users, User } from "lucide-react";

export default function MobileNavigation() {
  const navItems = [
    { icon: Home, label: "Home", href: "/", active: true },
    { icon: Book, label: "Learn", href: "/learn" },
    { icon: Trophy, label: "Compete", href: "/compete", hasNotification: true },
    { icon: Users, label: "Community", href: "/community" },
    { icon: User, label: "Profile", href: "/profile" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          
          return (
            <a 
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center py-2 px-3 relative ${
                item.active 
                  ? 'text-primary' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <IconComponent className="w-5 h-5 mb-1" />
              <span className={`text-xs ${item.active ? 'font-medium' : ''}`}>
                {item.label}
              </span>
              
              {item.hasNotification && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
