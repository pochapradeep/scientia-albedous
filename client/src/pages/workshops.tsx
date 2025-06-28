import { useState } from 'react';
import NavigationHeader from "@/components/navigation-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Wrench, 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  Star,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  Building2,
  Award,
  Download,
  BarChart3,
  MessageSquare,
  Target,
  Briefcase
} from 'lucide-react';

interface Workshop {
  id: number;
  title: string;
  description: string;
  type: 'hands-on' | 'theoretical' | 'hybrid';
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  maxParticipants: number;
  currentParticipants: number;
  date: string;
  time: string;
  location: string;
  isOnline: boolean;
  instructor: string;
  instructorCompany: string;
  skills: string[];
  requirements: string[];
  materials: string[];
  certification: boolean;
  price: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  registrationDeadline: string;
  imageUrl?: string;
}

type ActiveTab = 'browse' | 'my-workshops' | 'create' | 'analytics';

export default function Workshops() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const workshops: Workshop[] = [
    {
      id: 1,
      title: "PEM Electrolyzer Assembly & Testing",
      description: "Hands-on workshop covering the complete assembly process of Proton Exchange Membrane electrolyzers, including stack integration, testing protocols, and efficiency optimization techniques.",
      type: 'hands-on',
      level: 'advanced',
      duration: '2 days',
      maxParticipants: 20,
      currentParticipants: 18,
      date: '2025-02-15',
      time: '09:00 AM',
      location: 'GreenFuture Innovations Lab, Hyderabad',
      isOnline: false,
      instructor: 'Mr. Arjun Reddy',
      instructorCompany: 'GreenFuture Innovations',
      skills: ['Electrochemical Engineering', 'PEM Technology', 'Testing Protocols'],
      requirements: ['Basic electrochemistry knowledge', 'Safety training certification'],
      materials: ['Lab coat', 'Safety goggles', 'Notebook'],
      certification: true,
      price: 5000,
      status: 'upcoming',
      registrationDeadline: '2025-02-10'
    },
    {
      id: 2,
      title: "Green Hydrogen Production Economics",
      description: "Comprehensive analysis of green hydrogen production costs, market dynamics, government policies, and investment opportunities in the renewable energy sector.",
      type: 'theoretical',
      level: 'intermediate',
      duration: '1 day',
      maxParticipants: 50,
      currentParticipants: 32,
      date: '2025-02-20',
      time: '10:00 AM',
      location: 'Online via Zoom',
      isOnline: true,
      instructor: 'Dr. Priya Sharma',
      instructorCompany: 'Renewable Energy Institute',
      skills: ['Market Analysis', 'Economic Modeling', 'Policy Understanding'],
      requirements: ['Basic economics knowledge'],
      materials: ['Calculator', 'Excel/Spreadsheet software'],
      certification: true,
      price: 2500,
      status: 'upcoming',
      registrationDeadline: '2025-02-17'
    },
    {
      id: 3,
      title: "Solar Panel Integration with Electrolyzers",
      description: "Learn to design and implement integrated systems combining solar photovoltaic panels with hydrogen electrolyzers for off-grid renewable energy solutions.",
      type: 'hybrid',
      level: 'intermediate',
      duration: '3 days',
      maxParticipants: 25,
      currentParticipants: 25,
      date: '2025-02-25',
      time: '09:30 AM',
      location: 'Renewable Energy Campus, Bangalore',
      isOnline: false,
      instructor: 'Prof. Rajesh Kumar',
      instructorCompany: 'IIT Bangalore',
      skills: ['Solar Technology', 'System Integration', 'Grid Management'],
      requirements: ['Electrical engineering background', 'CAD software knowledge'],
      materials: ['Laptop', 'Multimeter', 'Design software'],
      certification: true,
      price: 7500,
      status: 'upcoming',
      registrationDeadline: '2025-02-20'
    }
  ];

  const myWorkshops = [
    {
      id: 1,
      title: "Advanced Fuel Cell Technology",
      participants: 45,
      date: '2025-03-05',
      status: 'published',
      registrations: 35
    },
    {
      id: 2,
      title: "Wind-to-Hydrogen Systems",
      participants: 30,
      date: '2025-03-12',
      status: 'draft',
      registrations: 0
    }
  ];

  const filteredWorkshops = workshops.filter(workshop => {
    const matchesSearch = workshop.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         workshop.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || workshop.type === selectedType;
    const matchesLevel = selectedLevel === 'all' || workshop.level === selectedLevel;
    return matchesSearch && matchesType && matchesLevel;
  });

  const WorkshopCard = ({ workshop }: { workshop: Workshop }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-48 bg-gradient-to-br from-blue-500 to-emerald-500 relative">
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-white/90 text-gray-800">
            {workshop.type}
          </Badge>
        </div>
        <div className="absolute top-4 right-4">
          <Badge variant={workshop.level === 'advanced' ? 'destructive' : workshop.level === 'intermediate' ? 'default' : 'secondary'}>
            {workshop.level}
          </Badge>
        </div>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold mb-1">{workshop.title}</h3>
          <p className="text-sm opacity-90">{workshop.instructor} • {workshop.instructorCompany}</p>
        </div>
      </div>
      
      <CardContent className="p-6">
        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {workshop.description}
        </p>
        
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <span>{new Date(workshop.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-gray-500" />
            <span>{workshop.duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <span className="truncate">{workshop.isOnline ? 'Online' : workshop.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-gray-500" />
            <span>{workshop.currentParticipants}/{workshop.maxParticipants}</span>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm font-medium mb-2">Skills Covered:</p>
          <div className="flex flex-wrap gap-1">
            {workshop.skills.slice(0, 3).map((skill, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
            {workshop.skills.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{workshop.skills.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-blue-600">₹{workshop.price.toLocaleString()}</span>
            {workshop.certification && (
              <div className="flex items-center space-x-1 mt-1">
                <Award className="h-4 w-4 text-yellow-500" />
                <span className="text-xs text-gray-600">Certificate included</span>
              </div>
            )}
          </div>
          <div className="space-x-2">
            <Button size="sm" variant="outline">
              <Eye className="h-4 w-4 mr-1" />
              Details
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              {workshop.currentParticipants >= workshop.maxParticipants ? 'Join Waitlist' : 'Register'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700">
      <NavigationHeader 
        mode="industry"
        currentPath="/workshops"
        userInfo={{
          name: "Arjun Reddy",
          status: "Gold Partner",
          company: "GreenFuture Innovations"
        }}
      />
      
      {/* Sub-header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Wrench className="h-8 w-8 text-blue-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Workshops & Training</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">Hands-on renewable energy learning experiences</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                {filteredWorkshops.length} workshops available
              </Badge>
              <Button 
                onClick={() => setActiveTab('create')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Workshop
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as ActiveTab)}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="browse" className="flex items-center space-x-2">
              <Search className="h-4 w-4" />
              <span>Browse Workshops</span>
            </TabsTrigger>
            <TabsTrigger value="my-workshops" className="flex items-center space-x-2">
              <Briefcase className="h-4 w-4" />
              <span>My Workshops</span>
            </TabsTrigger>
            <TabsTrigger value="create" className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Create Workshop</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Analytics</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="browse">
            {/* Search and Filter */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border p-6 mb-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search workshops by title or topic..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div>
                    <Label htmlFor="type-filter">Type</Label>
                    <select 
                      id="type-filter"
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full p-2 border rounded-md"
                    >
                      <option value="all">All Types</option>
                      <option value="hands-on">Hands-on</option>
                      <option value="theoretical">Theoretical</option>
                      <option value="hybrid">Hybrid</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="level-filter">Level</Label>
                    <select 
                      id="level-filter"
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="w-full p-2 border rounded-md"
                    >
                      <option value="all">All Levels</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Workshop Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredWorkshops.map((workshop) => (
                <WorkshopCard key={workshop.id} workshop={workshop} />
              ))}
            </div>

            {filteredWorkshops.length === 0 && (
              <div className="text-center py-12">
                <Wrench className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No workshops found</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Try adjusting your search criteria or create a new workshop
                </p>
                <Button onClick={() => setActiveTab('create')}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Workshop
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="my-workshops">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">My Created Workshops</h3>
                <Button onClick={() => setActiveTab('create')} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  New Workshop
                </Button>
              </div>

              <div className="grid gap-6">
                {myWorkshops.map((workshop) => (
                  <Card key={workshop.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{workshop.title}</CardTitle>
                          <CardDescription>Scheduled for {new Date(workshop.date).toLocaleDateString()}</CardDescription>
                        </div>
                        <Badge variant={workshop.status === 'published' ? 'default' : 'secondary'}>
                          {workshop.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">Max {workshop.participants} participants</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">{workshop.registrations} registrations</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">{new Date(workshop.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex space-x-3">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Messages
                        </Button>
                        <Button size="sm" variant="outline">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Analytics
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="create">
            <div className="bg-white dark:bg-gray-800 rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Create New Workshop</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="workshop-title">Workshop Title</Label>
                    <Input id="workshop-title" placeholder="e.g., Advanced Electrolyzer Assembly" />
                  </div>
                  
                  <div>
                    <Label htmlFor="workshop-type">Workshop Type</Label>
                    <select className="w-full p-2 border rounded-md">
                      <option>Hands-on</option>
                      <option>Theoretical</option>
                      <option>Hybrid</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="workshop-level">Difficulty Level</Label>
                    <select className="w-full p-2 border rounded-md">
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="duration">Duration</Label>
                    <Input id="duration" placeholder="e.g., 2 days, 6 hours" />
                  </div>

                  <div>
                    <Label htmlFor="max-participants">Maximum Participants</Label>
                    <Input id="max-participants" type="number" placeholder="25" />
                  </div>

                  <div>
                    <Label htmlFor="workshop-date">Workshop Date</Label>
                    <Input id="workshop-date" type="date" />
                  </div>

                  <div>
                    <Label htmlFor="workshop-time">Start Time</Label>
                    <Input id="workshop-time" type="time" />
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="description">Workshop Description</Label>
                    <textarea 
                      id="description" 
                      className="w-full p-3 border rounded-md h-32"
                      placeholder="Describe the workshop objectives, activities, and learning outcomes..."
                    />
                  </div>

                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="Address or 'Online'" />
                  </div>

                  <div>
                    <Label htmlFor="requirements">Prerequisites & Requirements</Label>
                    <textarea 
                      id="requirements" 
                      className="w-full p-3 border rounded-md h-24"
                      placeholder="List required knowledge, materials, certifications..."
                    />
                  </div>

                  <div>
                    <Label htmlFor="price">Registration Fee (₹)</Label>
                    <Input id="price" type="number" placeholder="5000" />
                  </div>

                  <div className="space-y-3">
                    <Label>Skills Covered</Label>
                    <div className="flex flex-wrap gap-2">
                      {["Green Hydrogen", "PEM Technology", "Solar Integration", "Wind Energy", "Battery Storage", "Grid Management"].map((skill) => (
                        <Badge key={skill} variant="outline" className="cursor-pointer hover:bg-blue-50">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="certification" />
                    <Label htmlFor="certification">Include certification upon completion</Label>
                  </div>

                  <div className="flex space-x-4">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Workshop
                    </Button>
                    <Button variant="outline">
                      Save Draft
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Workshop Analytics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600">12</div>
                    <div className="text-sm text-gray-600">Total Workshops</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-emerald-600">287</div>
                    <div className="text-sm text-gray-600">Total Participants</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-yellow-600">4.8</div>
                    <div className="text-sm text-gray-600">Average Rating</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-purple-600">₹1.2L</div>
                    <div className="text-sm text-gray-600">Total Revenue</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Workshop Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "PEM Electrolyzer Assembly", participants: 18, rating: 4.9, revenue: 90000 },
                      { name: "Solar Integration Workshop", participants: 25, rating: 4.7, revenue: 187500 },
                      { name: "Green Hydrogen Economics", participants: 32, rating: 4.8, revenue: 80000 }
                    ].map((workshop, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-medium">{workshop.name}</div>
                          <div className="text-sm text-gray-600">{workshop.participants} participants</div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span>{workshop.rating}</span>
                          </div>
                          <div className="text-sm font-medium">₹{workshop.revenue.toLocaleString()}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}