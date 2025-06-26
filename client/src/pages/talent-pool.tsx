import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Search, 
  Filter,
  Star,
  GraduationCap,
  MapPin,
  Calendar,
  Award,
  BookOpen,
  Target,
  Mail,
  Phone,
  Download,
  Heart,
  Building2,
  Zap,
  Clock,
  TrendingUp,
  ArrowLeft
} from "lucide-react";

interface Student {
  id: number;
  name: string;
  age: number;
  grade: string;
  school: string;
  location: string;
  profileImage?: string;
  platformScore: number;
  modulesCompleted: number;
  specializations: string[];
  achievements: string[];
  projectExperience: string[];
  skills: string[];
  interests: string[];
  availability: string;
  preferredInternshipType: string;
  lastActive: string;
  olympiadRank?: number;
  certifications: string[];
  contactEmail: string;
  contactPhone?: string;
  resumeUrl?: string;
  portfolioUrl?: string;
}

interface TalentFilters {
  location: string;
  grade: string;
  specialization: string;
  minScore: number;
  olympiadParticipants: boolean;
  availability: string;
}

export default function TalentPool() {
  const [activeTab, setActiveTab] = useState<'discover' | 'saved' | 'applications'>('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [savedCandidates, setSavedCandidates] = useState<number[]>([1, 5, 8]);
  const [filters, setFilters] = useState<TalentFilters>({
    location: '',
    grade: '',
    specialization: '',
    minScore: 0,
    olympiadParticipants: false,
    availability: ''
  });

  // Mock data - in real app this would come from API
  const students: Student[] = [
    {
      id: 1,
      name: "Aadhya Patel",
      age: 17,
      grade: "12th Science",
      school: "DPS International, Mumbai",
      location: "Mumbai, Maharashtra",
      platformScore: 2850,
      modulesCompleted: 12,
      specializations: ["Green Hydrogen", "PEM Electrolyzers", "Solar Technology"],
      achievements: ["Hydrogen Innovator", "Solar Pioneer", "Top 10 Regional"],
      projectExperience: ["Mini Solar Panel Design", "Hydrogen Storage System", "Energy Efficiency Audit"],
      skills: ["Python Programming", "CAD Design", "Data Analysis", "Technical Writing"],
      interests: ["Electrochemical Engineering", "Sustainable Transportation", "Energy Storage"],
      availability: "Summer Internship",
      preferredInternshipType: "Research & Development",
      lastActive: "2 hours ago",
      olympiadRank: 3,
      certifications: ["Certified Hydrogen Innovator", "Solar Energy Fundamentals"],
      contactEmail: "aadhya.patel@student.dps.edu",
      contactPhone: "+91 98765 43210",
      resumeUrl: "/resumes/aadhya-patel.pdf",
      portfolioUrl: "https://aadhya-portfolio.com"
    },
    {
      id: 2,
      name: "Arjun Krishnamurthy",
      age: 16,
      grade: "11th Science",
      school: "Kendriya Vidyalaya, Bangalore",
      location: "Bangalore, Karnataka",
      platformScore: 2650,
      modulesCompleted: 10,
      specializations: ["Wind Energy", "Grid Integration", "Smart Grids"],
      achievements: ["Wind Champion", "Grid Expert", "Community Leader"],
      projectExperience: ["Wind Turbine Optimization", "Smart Grid Simulation", "Energy Management App"],
      skills: ["MATLAB", "Arduino Programming", "Circuit Design", "Project Management"],
      interests: ["Power Electronics", "IoT Applications", "Renewable Integration"],
      availability: "Part-time",
      preferredInternshipType: "Technical Implementation",
      lastActive: "1 day ago",
      olympiadRank: 7,
      certifications: ["Wind Energy Specialist", "Smart Grid Fundamentals"],
      contactEmail: "arjun.k@kv.edu.in",
      contactPhone: "+91 87654 32109"
    },
    {
      id: 3,
      name: "Priya Sharma",
      age: 17,
      grade: "12th Science",
      school: "St. Xavier's School, Delhi",
      location: "New Delhi, Delhi",
      platformScore: 3200,
      modulesCompleted: 15,
      specializations: ["Solar Technology", "Energy Storage", "Green Hydrogen"],
      achievements: ["Eco Explorer", "Solar Pioneer", "Top Performer"],
      projectExperience: ["Solar Farm Design", "Battery Management System", "Green H2 Production Model"],
      skills: ["AutoCAD", "Python", "Research Methods", "Presentation Skills"],
      interests: ["Photovoltaic Systems", "Battery Technology", "Policy Analysis"],
      availability: "Summer Internship",
      preferredInternshipType: "Research & Policy",
      lastActive: "4 hours ago",
      olympiadRank: 1,
      certifications: ["Advanced Solar Technology", "Energy Storage Systems"],
      contactEmail: "priya.sharma@stxaviers.edu",
      portfolioUrl: "https://priya-energy-projects.com"
    },
    {
      id: 4,
      name: "Vikram Singh",
      age: 16,
      grade: "11th Science",
      school: "DAV Public School, Pune",
      location: "Pune, Maharashtra",
      platformScore: 2420,
      modulesCompleted: 8,
      specializations: ["Biomass Energy", "Waste-to-Energy", "Sustainability"],
      achievements: ["Sustainability Champion", "Innovation Award", "Community Impact"],
      projectExperience: ["Biogas Plant Model", "Waste Management System", "Sustainability Audit"],
      skills: ["Chemical Analysis", "Process Design", "Environmental Science", "Team Leadership"],
      interests: ["Biochemical Engineering", "Circular Economy", "Environmental Policy"],
      availability: "Flexible",
      preferredInternshipType: "Sustainability & Operations",
      lastActive: "6 hours ago",
      certifications: ["Biomass Energy Fundamentals", "Waste Management"],
      contactEmail: "vikram.singh@dav.edu"
    },
    {
      id: 5,
      name: "Ananya Reddy",
      age: 17,
      grade: "12th Science",
      school: "Narayana Group of Schools, Hyderabad",
      location: "Hyderabad, Telangana",
      platformScore: 2980,
      modulesCompleted: 13,
      specializations: ["Green Hydrogen", "Electrolyzer Technology", "Industrial Applications"],
      achievements: ["Hydrogen Expert", "Technical Excellence", "Research Scholar"],
      projectExperience: ["PEM Electrolyzer Prototype", "Hydrogen Fuel Cell", "Industrial Process Design"],
      skills: ["Chemical Engineering", "MATLAB", "Lab Techniques", "Technical Documentation"],
      interests: ["Electrochemical Engineering", "Industrial Chemistry", "Process Optimization"],
      availability: "Summer Internship",
      preferredInternshipType: "Technical Research",
      lastActive: "1 hour ago",
      olympiadRank: 5,
      certifications: ["Advanced Electrolyzer Technology", "Industrial Hydrogen Systems"],
      contactEmail: "ananya.reddy@narayana.edu",
      resumeUrl: "/resumes/ananya-reddy.pdf"
    }
  ];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.specializations.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         student.school.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation = !filters.location || student.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesGrade = !filters.grade || student.grade.includes(filters.grade);
    const matchesSpecialization = !filters.specialization || 
                                 student.specializations.some(spec => spec.toLowerCase().includes(filters.specialization.toLowerCase()));
    const matchesScore = student.platformScore >= filters.minScore;
    const matchesOlympiad = !filters.olympiadParticipants || student.olympiadRank !== undefined;
    const matchesAvailability = !filters.availability || student.availability.toLowerCase().includes(filters.availability.toLowerCase());

    return matchesSearch && matchesLocation && matchesGrade && matchesSpecialization && matchesScore && matchesOlympiad && matchesAvailability;
  });

  const savedStudents = students.filter(student => savedCandidates.includes(student.id));

  const toggleSaveCandidate = (studentId: number) => {
    setSavedCandidates(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const StudentCard = ({ student, showActions = true }: { student: Student; showActions?: boolean }) => (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
              {student.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <CardTitle className="text-lg">{student.name}</CardTitle>
              <CardDescription>{student.grade} • {student.school}</CardDescription>
            </div>
          </div>
          {showActions && (
            <div className="flex space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleSaveCandidate(student.id)}
                className={savedCandidates.includes(student.id) ? "text-red-500" : "text-gray-400"}
              >
                <Heart className={`h-4 w-4 ${savedCandidates.includes(student.id) ? "fill-current" : ""}`} />
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">{student.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="h-4 w-4 text-yellow-500" />
            <span className="font-semibold">{student.platformScore}</span>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <BookOpen className="h-4 w-4 text-blue-500" />
            <span>{student.modulesCompleted} modules</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4 text-gray-500" />
            <span>{student.lastActive}</span>
          </div>
        </div>

        {student.olympiadRank && (
          <div className="flex items-center space-x-2">
            <Award className="h-4 w-4 text-purple-500" />
            <span className="text-sm font-medium">Olympiad Rank #{student.olympiadRank}</span>
          </div>
        )}

        <div>
          <Label className="text-sm font-medium mb-2 block">Specializations</Label>
          <div className="flex flex-wrap gap-1">
            {student.specializations.slice(0, 3).map((spec, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {spec}
              </Badge>
            ))}
            {student.specializations.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{student.specializations.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        <div>
          <Label className="text-sm font-medium mb-2 block">Key Skills</Label>
          <div className="flex flex-wrap gap-1">
            {student.skills.slice(0, 4).map((skill, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div className="text-sm">
          <span className="font-medium">Availability:</span> {student.availability}
        </div>

        {showActions && (
          <div className="flex space-x-2 pt-2">
            <Button size="sm" className="flex-1">
              <Mail className="h-4 w-4 mr-1" />
              Contact
            </Button>
            <Button variant="outline" size="sm">
              View Profile
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Users className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Talent Pool</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Discover and recruit renewable energy talent</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                {filteredStudents.length} candidates available
              </Badge>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export List
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="discover" className="flex items-center space-x-2">
              <Search className="h-4 w-4" />
              <span>Discover Talent</span>
            </TabsTrigger>
            <TabsTrigger value="saved" className="flex items-center space-x-2">
              <Heart className="h-4 w-4" />
              <span>Saved Candidates ({savedCandidates.length})</span>
            </TabsTrigger>
            <TabsTrigger value="applications" className="flex items-center space-x-2">
              <Target className="h-4 w-4" />
              <span>Applications</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="discover">
            {/* Search and Filter Bar */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border p-6 mb-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by name, specialization, or school..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center space-x-2"
                >
                  <Filter className="h-4 w-4" />
                  <span>Filters</span>
                </Button>
              </div>

              {showFilters && (
                <div className="mt-4 pt-4 border-t">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        placeholder="e.g., Mumbai, Bangalore"
                        value={filters.location}
                        onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="grade">Grade</Label>
                      <Input
                        id="grade"
                        placeholder="e.g., 11th, 12th"
                        value={filters.grade}
                        onChange={(e) => setFilters(prev => ({ ...prev, grade: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="specialization">Specialization</Label>
                      <Input
                        id="specialization"
                        placeholder="e.g., Green Hydrogen, Solar"
                        value={filters.specialization}
                        onChange={(e) => setFilters(prev => ({ ...prev, specialization: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="minScore">Minimum Platform Score</Label>
                      <Input
                        id="minScore"
                        type="number"
                        placeholder="e.g., 2000"
                        value={filters.minScore || ''}
                        onChange={(e) => setFilters(prev => ({ ...prev, minScore: parseInt(e.target.value) || 0 }))}
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="olympiad"
                        checked={filters.olympiadParticipants}
                        onChange={(e) => setFilters(prev => ({ ...prev, olympiadParticipants: e.target.checked }))}
                      />
                      <Label htmlFor="olympiad">Olympiad Participants Only</Label>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Students Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStudents.map(student => (
                <StudentCard key={student.id} student={student} />
              ))}
            </div>

            {filteredStudents.length === 0 && (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No candidates found</h3>
                <p className="text-gray-600 dark:text-gray-400">Try adjusting your search criteria or filters</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="saved">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedStudents.map(student => (
                <StudentCard key={student.id} student={student} />
              ))}
            </div>

            {savedStudents.length === 0 && (
              <div className="text-center py-12">
                <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No saved candidates</h3>
                <p className="text-gray-600 dark:text-gray-400">Save candidates from the Discover tab to build your talent pipeline</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="applications">
            <div className="text-center py-12">
              <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Application Management</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Track and manage internship applications and hiring pipeline
              </p>
              <Button>
                <Building2 className="h-4 w-4 mr-2" />
                Post New Internship
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}