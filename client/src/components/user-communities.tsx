import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Lock, Globe, MessageCircle } from "lucide-react";

interface UserCommunity {
  id: string;
  name: string;
  type: "public" | "private";
  members: number;
  category: string;
  lastActivity: string;
  unreadMessages: number;
}

export default function UserCommunities() {
  const userCommunities: UserCommunity[] = [
    {
      id: "2",
      name: "PEM Electrolysers",
      type: "public",
      members: 567,
      category: "Technology",
      lastActivity: "2 hours ago",
      unreadMessages: 3
    },
    {
      id: "5",
      name: "Marine Hydrogen Systems", 
      type: "public",
      members: 234,
      category: "Marine",
      lastActivity: "1 day ago",
      unreadMessages: 0
    }
  ];

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Your Communities</h2>
          <Button variant="ghost" className="text-primary hover:text-primary/80">
            View All
          </Button>
        </div>

        {userCommunities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {userCommunities.map((community) => (
              <Card key={community.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-2 ${
                        community.type === "public" 
                          ? "bg-green-100 text-green-600" 
                          : "bg-blue-100 text-blue-600"
                      }`}>
                        {community.type === "public" ? (
                          <Globe className="w-4 h-4" />
                        ) : (
                          <Lock className="w-4 h-4" />
                        )}
                      </div>
                      <Badge className="bg-slate-100 text-slate-600 text-xs">
                        {community.category}
                      </Badge>
                    </div>
                    {community.unreadMessages > 0 && (
                      <Badge className="bg-red-500 text-white text-xs">
                        {community.unreadMessages}
                      </Badge>
                    )}
                  </div>
                  
                  <h3 className="font-semibold text-slate-900 mb-2 text-sm">{community.name}</h3>
                  
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <div className="flex items-center">
                      <Users className="w-3 h-3 mr-1" />
                      <span>{community.members} members</span>
                    </div>
                    <span>{community.lastActivity}</span>
                  </div>
                  
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full text-xs"
                  >
                    <MessageCircle className="w-3 h-3 mr-1" />
                    Open Discussion
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-8">
            <CardContent>
              <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No Communities Yet</h3>
              <p className="text-slate-600 mb-4">
                Join communities to connect with fellow renewable energy enthusiasts
              </p>
              <Button>Explore Communities</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}