import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Users, Lock, Globe, ChevronRight } from "lucide-react";

interface Community {
  id: string;
  name: string;
  description: string;
  type: "public" | "private";
  members: number;
  category: string;
  inviteCode: string;
  isJoined: boolean;
}

export default function Community() {
  const [searchQuery, setSearchQuery] = useState("");
  const [inviteCode, setInviteCode] = useState("");

  const communities: Community[] = [
    {
      id: "1",
      name: "Green Hydrogen in Aviation",
      description: "Exploring hydrogen fuel cells for aircraft propulsion and airport ground equipment. Discuss innovations from Airbus, Boeing, and emerging aviation startups.",
      type: "public",
      members: 342,
      category: "Aviation",
      inviteCode: "GH-AVIATION-2025",
      isJoined: false
    },
    {
      id: "2", 
      name: "PEM Electrolysers",
      description: "Deep dive into Proton Exchange Membrane technology. Share research, efficiency improvements, and manufacturing processes from industry leaders.",
      type: "public",
      members: 567,
      category: "Technology",
      inviteCode: "PEM-ELECTRO-TECH",
      isJoined: true
    },
    {
      id: "3",
      name: "Automobile & Fuel Cells",
      description: "Hydrogen-powered vehicles, refueling infrastructure, and automotive industry transformation. From Toyota Mirai to Hyundai NEXO innovations.",
      type: "public", 
      members: 789,
      category: "Automotive",
      inviteCode: "AUTO-H2-FUTURE",
      isJoined: false
    },
    {
      id: "4",
      name: "Industrial H2 Applications",
      description: "Steel production, chemical processing, and heavy industry applications. Exclusive discussions on large-scale industrial projects.",
      type: "private",
      members: 156,
      category: "Industry",
      inviteCode: "IND-H2-STEEL-PRO",
      isJoined: false
    },
    {
      id: "5",
      name: "Marine Hydrogen Systems",
      description: "Hydrogen fuel systems for ships, submarines, and offshore platforms. Maritime decarbonization strategies and port infrastructure.",
      type: "public",
      members: 234,
      category: "Marine",
      inviteCode: "MARINE-H2-SEAS",
      isJoined: false
    },
    {
      id: "6",
      name: "Research Lab Network",
      description: "Private network for researchers working on cutting-edge hydrogen technologies. Share unpublished findings and collaborate on projects.",
      type: "private",
      members: 89,
      category: "Research",
      inviteCode: "LAB-RESEARCH-NET",
      isJoined: false
    }
  ];

  const filteredCommunities = communities.filter(community =>
    community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    community.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    community.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const publicCommunities = filteredCommunities.filter(c => c.type === "public");
  const privateCommunities = filteredCommunities.filter(c => c.type === "private");

  const handleJoinCommunity = (communityId: string) => {
    console.log(`Joining community ${communityId}`);
    // Handle join logic
  };

  const handleJoinWithCode = () => {
    const community = communities.find(c => c.inviteCode === inviteCode.toUpperCase());
    if (community) {
      console.log(`Joining ${community.name} with code ${inviteCode}`);
      setInviteCode("");
    } else {
      console.log("Invalid invite code");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-white border-b py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Communities</h1>
            <p className="text-lg text-slate-600 mb-6">
              Connect with fellow renewable energy enthusiasts and experts
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Search communities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Public Communities */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Globe className="w-6 h-6 text-green-600 mr-2" />
            <h2 className="text-2xl font-bold text-slate-900">Public Communities</h2>
            <Badge className="ml-3 bg-green-100 text-green-800">{publicCommunities.length} available</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {publicCommunities.map((community) => (
              <Card key={community.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                        <Users className="w-5 h-5 text-green-600" />
                      </div>
                      <Badge className="bg-green-100 text-green-800 text-xs">
                        {community.category}
                      </Badge>
                    </div>
                    <Badge className="bg-slate-100 text-slate-600 text-xs">
                      {community.members} members
                    </Badge>
                  </div>
                  
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{community.name}</h3>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-3">{community.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">Code: {community.inviteCode}</span>
                    <Button 
                      size="sm"
                      variant={community.isJoined ? "outline" : "default"}
                      onClick={() => handleJoinCommunity(community.id)}
                      className={community.isJoined ? "text-green-600 border-green-600" : ""}
                    >
                      {community.isJoined ? "Joined" : "Join"}
                      {!community.isJoined && <ChevronRight className="w-4 h-4 ml-1" />}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Private Communities Section */}
          <div className="border-t pt-8">
            <div className="flex items-center mb-6">
              <Lock className="w-6 h-6 text-blue-600 mr-2" />
              <h2 className="text-2xl font-bold text-slate-900">Private Communities</h2>
              <Badge className="ml-3 bg-blue-100 text-blue-800">Invite only</Badge>
            </div>

            {/* Invite Code Entry */}
            <Card className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-3">Join Private Community</h3>
                <p className="text-slate-600 mb-4">
                  Enter an invite code shared by existing members to join exclusive communities
                </p>
                <div className="flex gap-3">
                  <Input
                    placeholder="Enter invite code (e.g., LAB-RESEARCH-NET)"
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                    className="flex-1"
                  />
                  <Button onClick={handleJoinWithCode} disabled={!inviteCode}>
                    Join Community
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Private Communities Display */}
            {privateCommunities.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {privateCommunities.map((community) => (
                  <Card key={community.id} className="hover:shadow-lg transition-shadow border-blue-200">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                            <Lock className="w-5 h-5 text-blue-600" />
                          </div>
                          <Badge className="bg-blue-100 text-blue-800 text-xs">
                            {community.category}
                          </Badge>
                        </div>
                        <Badge className="bg-slate-100 text-slate-600 text-xs">
                          {community.members} members
                        </Badge>
                      </div>
                      
                      <h3 className="font-bold text-lg text-slate-900 mb-2">{community.name}</h3>
                      <p className="text-slate-600 text-sm mb-4 line-clamp-3">{community.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">Private</span>
                        <Button 
                          size="sm"
                          variant="outline"
                          className="text-blue-600 border-blue-600"
                          disabled
                        >
                          Invite Required
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}